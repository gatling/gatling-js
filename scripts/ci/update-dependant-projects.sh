#!/usr/bin/env bash

set -e -o pipefail

# Opens a pull request in every project depending on gatling-js, updating it to the versions it is
# given. Only the JavaScript modules are covered: the JVM modules and the build tool plugins are
# updated by gatling-update-dependant-projects.sh, which is run by hand.
#
# Meant to be run by a GitHub Actions workflow, which has to provide:
#  - GH_TOKEN, a token with write access to the updated repositories: it clones them, pushes the
#    branches and opens the pull requests
#  - COMMIT_AUTHOR_NAME and COMMIT_AUTHOR_EMAIL, the identity the commits are authored with
#  - RUN_URL, the url of the run, named in the pull request descriptions
#
# npm 11.5.1 or later is needed, '--min-release-age' being used to install the npm projects.
#
# The versions to pin are given by the caller, which already knows them: the release publishes
# gatling-js, gatling-js is built against the GraalJS the cloud has to run it on, and the private
# postman adapter the cloud pins is the same version as the public one, qualified with '.FL'.
#
# Every '@gatling.io/*' package of the version given has to be published on npm by then, the
# dependant npm projects being installed against it. That includes '@gatling.io/postman', which
# gatling-postman publishes rather than this project.

usage() {
  echo "Updates every project depending on gatling-js to the versions it is given." >&2
  echo >&2
  echo "Usage: scripts/ci/$(basename -- "$0") --gatling-js-version <version>" >&2
  echo "       --graal-js-version <version> [--dry-run]" >&2
  echo >&2
  echo "Options:" >&2
  echo "  --gatling-js-version <version>" >&2
  echo "                       required, the gatling-js version to pin, which every" >&2
  echo "                       '@gatling.io/*' package is published with" >&2
  echo "  --graal-js-version <version>" >&2
  echo "                       required, the GraalJS version gatling-js is built against, held by" >&2
  echo "                       the 'graalvmJsVersion' val of jvm/build.sbt" >&2
  echo "  --dry-run            print the commit every project would get, instead of pushing it" >&2
  echo "                       and opening a pull request" >&2
  echo "  --help               print this help" >&2
  echo >&2
  echo "Environment:" >&2
  echo "  GH_TOKEN             required, a token with write access to the updated repositories" >&2
  echo "  COMMIT_AUTHOR_NAME   required to open pull requests, the name the commits are" >&2
  echo "                       authored with" >&2
  echo "  COMMIT_AUTHOR_EMAIL  required to open pull requests, the matching email address" >&2
  echo "  RUN_URL              optional, the url of the run, named in the descriptions" >&2
}

# Check that a version option was given and holds a version: it is pinned in the files of other
# projects, where a mistake would be opened as a pull request
# Usage: check_version_option <option> <value>
check_version_option() {
  if [[ -z "$2" ]]; then
    echo "Error: '$1' is required." >&2
    usage
    exit 1
  fi

  if [[ ! "$2" =~ ^[0-9]+(\.[0-9]+)+([.-][0-9A-Za-z]+)*$ ]]; then
    echo "Error: '$2' is not a version." >&2
    usage
    exit 1
  fi
}

# Check that all required tools are available
for tool in gh git jq npm; do
  if ! command -v "$tool" > /dev/null; then
    echo "::error::'$tool' is required but was not found in PATH."
    exit 1
  fi
done

# Opening the pull requests is what this script is for, a dry run being how it is tried out
dry_run=false

# Required, so they stay empty until the options are read
gatling_js_version=""
graal_js_version=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --gatling-js-version)
      if [[ $# -lt 2 ]]; then
        echo "Error: '--gatling-js-version' requires a value." >&2
        usage
        exit 1
      fi
      gatling_js_version="$2"
      shift 2
      ;;
    --graal-js-version)
      if [[ $# -lt 2 ]]; then
        echo "Error: '--graal-js-version' requires a value." >&2
        usage
        exit 1
      fi
      graal_js_version="$2"
      shift 2
      ;;
    --dry-run)
      dry_run=true
      shift
      ;;
    --help)
      usage
      exit 0
      ;;
    *)
      echo "Error: unexpected argument '$1', only options are accepted." >&2
      usage
      exit 1
      ;;
  esac
done

check_version_option --gatling-js-version "$gatling_js_version"
check_version_option --graal-js-version "$graal_js_version"

# Gatling Postman is not released for a milestone, as the release workflow says when it skips one,
# so the cloud would have no private adapter to pin for it
if [[ "$gatling_js_version" == *-* ]]; then
  echo "::error::'$gatling_js_version' is a milestone, which the dependant projects do not follow."
  exit 1
fi

# 'gh' reads the token from the environment, and it is also what gives git access to the private
# repositories: no ssh key is available on a runner
if [[ -z "${GH_TOKEN:-}" ]]; then
  echo "::error::GH_TOKEN is required, with write access to the updated repositories."
  exit 1
fi

# A runner has no git identity of its own, so the commits are authored with the one of the workflow.
# A dry run commits too, to print the diff, and may rely on a local identity instead.
commit_author_name="${COMMIT_AUTHOR_NAME:-}"
commit_author_email="${COMMIT_AUTHOR_EMAIL:-}"

if [[ "$dry_run" == "false" && ( -z "$commit_author_name" || -z "$commit_author_email" ) ]]; then
  echo "::error::COMMIT_AUTHOR_NAME and COMMIT_AUTHOR_EMAIL are required to open pull requests."
  exit 1
fi

# Let git authenticate with the token 'gh' holds, which is only done on a runner: this writes to the
# global git configuration, which a run outside of one has no reason to touch
if [[ "${GITHUB_ACTIONS:-}" == "true" ]]; then
  gh auth setup-git
fi

# The clones, the versions to pin and the outcome of every project are kept in a temporary
# directory, removed when the script exits
tmp_dir="$(mktemp -d)"

cleanup() {
  rm -rf -- "$tmp_dir"
}

# A handler which returns resumes the script, so the signals have to end it themselves: interrupting
# a run which opens pull requests has to stop it from opening the next one
trap cleanup EXIT
trap 'cleanup; exit 130' INT
trap 'cleanup; exit 143' TERM

# Print the major and minor of a version, e.g. '3.16' for '3.16.102'
# Usage: version_minor <version>
version_minor() {
  cut -d '.' -f 1,2 <<< "$1"
}

# Keep the '<major>.<minor> <version>' lines of a project for stage two, which needs every supported
# version and not only the latest one. A file is used, stage two running in subshells.
# Usage: <minor versions> | store_minor_versions <project>
store_minor_versions() {
  cat > "$tmp_dir/minor-versions-$1"
}

# Print the '<major>.<minor> <version>' lines of a project, as kept by 'store_minor_versions'
# Usage: minor_versions <project>
minor_versions() {
  cat "$tmp_dir/minor-versions-$1"
}

# Print the header naming the project whose versions follow, as a comment so that the output stays
# straightforward to parse
# Usage: print_project_header <owner/repo>
print_project_header() {
  echo
  echo "### $1"
}


# --------------------------------------------------------------------------------------------------
# Stage one: the versions this run pins
# --------------------------------------------------------------------------------------------------

# 'exit' in a function only exits the subshell it runs in, so every version is first assigned to a
# variable: an assignment failing does abort the script, an unchecked command substitution would not
echo "## Stage 1: the versions to pin"

print_project_header gatling/gatling-js

# The version comes from the release, which every '@gatling.io/*' package is published with. Only
# the minor it belongs to moves: the versions the projects pin for the older ones are left alone.
gatling_js_minor="$(version_minor "$gatling_js_version")"
store_minor_versions gatling-js <<< "$gatling_js_minor $gatling_js_version"
echo "gatling-js-latest=$gatling_js_version"
echo "gatling-js-$gatling_js_minor=$gatling_js_version"

print_project_header gatling/gatling-postman

# The cloud pins the private build of the adapter, which is the public one's version qualified
# with '.FL', released by gatling-postman along with the '@gatling.io/postman' package
gatling_postman_private_version="$gatling_js_version.FL"
store_minor_versions gatling-postman-private <<< "$gatling_js_minor $gatling_postman_private_version"
echo "gatling-postman-private-latest=$gatling_postman_private_version"
echo "gatling-postman-private-$gatling_js_minor=$gatling_postman_private_version"

echo
echo "### GraalJS"

# gatling-js runs on GraalJS, which the cloud has to run the simulations on
echo "graal-js=$graal_js_version"


# --------------------------------------------------------------------------------------------------
# Stage two: update the projects depending on gatling-js
# --------------------------------------------------------------------------------------------------

# One branch per released version, so that a run which is retried pushes over nothing and simply
# finds the pull requests of the previous attempt
branch_name="chore/update-gatling-js-$gatling_js_version"

# The outcome of every project, collected by 'update_project' and reported at the end of the script.
# Files are used rather than variables, 'update_project' doing its work in a subshell.
# Each line of the updated projects is a project and, when one was opened, its pull request.
updated_projects_file="$tmp_dir/updated-projects"
unchanged_projects_file="$tmp_dir/unchanged-projects"
skipped_projects_file="$tmp_dir/skipped-projects"
failed_projects_file="$tmp_dir/failed-projects"

# Print the versions a project moved to, one line per dependency, e.g. 'gatling-js: 3.16.1 -> 3.16.4'.
# A dependency pinned in several files may have been pinned to different versions, all of them being
# reported, and a version moved from may be unknown.
# Usage: recorded_updates
recorded_updates() {
  if [[ ! -s "$(updates_file)" ]]; then
    return 0
  fi

  sort --unique "$(updates_file)" \
    | awk '
        {
          if (!($1 in new_versions)) {
            dependencies[++count] = $1
            new_versions[$1] = $3
          }
          if ($2 != "?" && $2 != "") {
            old_versions[$1] = (old_versions[$1] == "" ? $2 : old_versions[$1] ", " $2)
          }
        }

        END {
          for (i = 1; i <= count; i++) {
            dependency = dependencies[i]
            if (old_versions[dependency] == "") {
              printf "- %s: %s\n", dependency, new_versions[dependency]
            } else {
              printf "- %s: %s -> %s\n", dependency, old_versions[dependency], new_versions[dependency]
            }
          }
        }
      '
}

# Print the subject of the commit of a project: the dependency it moved when it moved a single one,
# and the versions as a whole otherwise
# Usage: commit_subject
commit_subject() {
  local updates

  updates="$(recorded_updates)"

  if [[ "$(wc -l <<< "$updates")" -eq 1 && -n "$updates" ]]; then
    # '- gatling-js: 3.16.1 -> 3.16.4' becomes 'update gatling-js to 3.16.4'
    echo "chore: update $(cut -d ':' -f 1 <<< "${updates#- }") to ${updates##* }"
  else
    echo "chore: update gatling-js versions"
  fi
}

# Print the description of the pull request of a project: what it moved, what it leaves to be done,
# and where it comes from
# Usage: pull_request_body
pull_request_body() {
  local updates

  updates="$(recorded_updates)"

  if [[ -n "$updates" ]]; then
    echo "$updates"
  else
    echo "No version changed."
  fi

  if [[ -s "$(notes_file)" ]]; then
    echo
    while read -r note; do
      echo "- $note"
    done < "$(notes_file)"
  fi

  echo
  if [[ -n "${RUN_URL:-}" ]]; then
    echo "Opened by the Gatling JS workflow: $RUN_URL"
  else
    echo "Opened with \`scripts/ci/$(basename -- "$0")\`."
  fi
}

# Clone a dependant project, apply the modifications performed by the given function, then open a
# pull request, or print the diff of the resulting commit in a dry run.
# A project which cannot be updated is reported and skipped, the other projects still being updated.
# The modify function is called with the project's directory as its working directory, and records
# what it changed, which names the commit and describes the pull request.
# Usage: update_project <owner/repo> <modify function>
update_project() {
  local project="$1"
  local modify="$2"
  local project_dir="$tmp_dir/${project##*/}"
  local default_branch
  local pull_request
  local status

  echo
  echo "### Updating $project"

  # A failing project must not abort the whole run. 'set -e' is ignored inside a subshell used as a
  # condition, so the subshell is run as a plain command, re-enabling 'set -e' for itself, and its
  # status is read afterwards.
  set +e
  (
    set -e

    # Shallow clone of the default branch only, the history not being needed. Cloning over https
    # rather than ssh, a runner having no ssh key but the token 'gh' holds.
    git clone --depth=1 --single-branch "https://github.com/$project.git" "$project_dir"

    cd "$project_dir"

    default_branch="$(git branch --show-current)"

    # The identity is set per clone rather than globally, which a run outside of a runner would
    # otherwise inherit. A dry run may come without one, and a runner has none of its own, so the
    # commit it makes to print the diff is authored by a placeholder.
    git config user.name "${commit_author_name:-gatling-js dry run}"
    git config user.email "${commit_author_email:-dry-run@localhost}"

    # A retried run leaves the pull requests of the previous attempt alone. The branch alone does
    # not tell: a push whose pull request failed to open leaves one behind, which has to be redone.
    pull_request="$(gh pr list --head "$branch_name" --json url --jq '.[0].url // empty')"

    if [[ -n "$pull_request" ]]; then
      echo "$project" >> "$skipped_projects_file"
      echo "::notice::$project already has the pull request $pull_request"
      exit 0
    fi

    git switch --create "$branch_name"

    "$modify"

    # An unchanged project is simply one which does not need the update
    if [[ -z "$(git status --porcelain)" ]]; then
      echo "$project" >> "$unchanged_projects_file"
      echo "Already up to date."
      exit 0
    fi

    git add --all
    git commit --quiet --message "$(commit_subject)" --message "$(pull_request_body)"

    if [[ "$dry_run" == "true" ]]; then
      # Nothing is pushed: the commit only exists in the temporary clone, and is printed for review
      git --no-pager show
      echo "$project" >> "$updated_projects_file"
      exit 0
    fi

    # No pull request uses this branch, so a leftover from a previous attempt can be overwritten
    git push --force --set-upstream origin "$branch_name"

    pull_request="$(gh pr create \
      --base "$default_branch" \
      --head "$branch_name" \
      --title "$(commit_subject)" \
      --body "$(pull_request_body)")"

    echo "$project $pull_request" >> "$updated_projects_file"
    echo "::notice::Opened $pull_request"
  )
  status=$?
  set -e

  if [[ "$status" -ne 0 ]]; then
    echo "::error::Could not update $project, skipping it."
    echo "$project" >> "$failed_projects_file"
  fi
}

# What the modify function of a project changed, collected for its commit message and its pull
# request description. Files are used, the modify functions running in subshells.
# Usage: updates_file | notes_file
updates_file() {
  echo "$tmp_dir/updates-${project##*/}"
}

notes_file() {
  echo "$tmp_dir/notes-${project##*/}"
}

# Record a version a project just moved to. The version it moved from may be unknown, and several
# files of a project may move from different ones.
# Usage: record_update <dependency> <old version> <new version>
record_update() {
  echo "$1 ${2:-?} $3" >> "$(updates_file)"
}

# Record something the reader of the pull request has to know beyond the versions themselves
# Usage: record_note <note>
record_note() {
  echo "$1" >> "$(notes_file)"
}

# Print the version a line pins, which is the last version-looking token it holds: the ones before it
# are part of a tag or of a variable name
# Usage: <line> | pinned_version_of_line
pinned_version_of_line() {
  grep --only-matching --extended-regexp '[0-9]+(\.[0-9]+)+([.-][0-9A-Za-z]+)*' \
    | tail -n 1
}

# Replace in a file the version a dependency is pinned to, recording the change. A file with no match
# is an error, meaning the project no longer has the shape the caller expects.
# Usage: substitute_version_in_file <file> <dependency> <version> <pattern> <replacement>
substitute_version_in_file() {
  local file="$1"
  local dependency="$2"
  local version="$3"
  local pattern="$4"
  local replacement="$5"
  local old_version

  if ! grep --quiet --extended-regexp "$pattern" "$file"; then
    echo "Error: no $dependency version found in $file." >&2
    return 1
  fi

  # Only the version is read, not the whole line, so a trailing comment is not mistaken for it.
  # An unreadable version is not worth failing over, the substitution itself being what matters.
  old_version="$(grep --max-count=1 --only-matching --extended-regexp "$pattern" "$file" \
    | pinned_version_of_line || true)"

  # 'sed --in-place' behaves differently on GNU and BSD sed, so the file is rewritten instead
  sed -E "s|$pattern|$replacement|" "$file" > "$file.new"

  if ! cmp --silent -- "$file" "$file.new"; then
    record_update "$dependency" "$old_version" "$version"
  fi

  mv -- "$file.new" "$file"
}

# Update all the '@gatling.io/*' dependencies and devDependencies of the package.json in the current
# directory. A missing key is left out rather than added, so that the file keeps its shape.
update_package_json() {
  local gatling_dependencies='[(.dependencies // {}), (.devDependencies // {})]
    | map(with_entries(select(.key | startswith("@gatling.io/"))))'
  local old_versions
  local old_version

  old_versions="$(jq --sort-keys "$gatling_dependencies" package.json)"

  jq --arg version "$gatling_js_version" '
      def bump: with_entries(if (.key | startswith("@gatling.io/")) then .value = $version else . end);
      (if has("dependencies") then .dependencies |= bump else . end)
      | (if has("devDependencies") then .devDependencies |= bump else . end)
    ' package.json > package.json.new

  # Comparing the dependencies rather than the files leaves a package.json which jq would reformat,
  # but whose '@gatling.io/*' versions are already the right ones, exactly as it is
  if [[ "$old_versions" == "$(jq --sort-keys "$gatling_dependencies" package.json.new)" ]]; then
    rm -f -- package.json.new
    return 0
  fi

  old_version="$(jq --raw-output '[.[] | to_entries[] | .value] | first // empty' <<< "$old_versions")"
  record_update "@gatling.io/*" "$old_version" "$gatling_js_version"

  mv -- package.json.new package.json
}

# Update every npm project of the current project, then reinstall its dependencies.
update_npm_projects() {
  local package_file

  while IFS= read -r package_file; do
    echo "Updating $package_file"
    (
      cd "$(dirname -- "$package_file")"
      update_package_json

      # Reinstalling is only worth its time when a dependency actually changed. The project was
      # freshly cloned and branched, so any change to the file is the one just made.
      if [[ -z "$(git status --porcelain -- package.json)" ]]; then
        echo "No '@gatling.io' dependency changed, skipping the npm commands."
      else
        # The dependant projects require a minimum release age, which the version just released has
        # not reached. The install scripts of the dependencies are left out, the token of the
        # workflow being in the environment, as release.yml also points out.
        npm install --ignore-scripts --min-release-age=0
        npm update --ignore-scripts
      fi

      if [[ -n "$(git status --porcelain -- .)" && -z "$(git status --porcelain -- package.json)" ]]; then
        record_note "Only package-lock.json was refreshed in ${package_file%/package.json}."
      fi
    )
  done < <(find . -name package.json -not -path '*/node_modules/*' | sort)
}

# The sbt build of frontline-cloud keys every supported Gatling version by a val named after its
# major and minor, e.g. 'gatling316Version' for 3.16
# Usage: gatling_version_val <major.minor>
gatling_version_val() {
  echo "gatling${1//./}Version"
}

# The major and minor of a version val, e.g. '3.16' for 'gatling316Version': the major is always a
# single digit, the rest of the digits being the minor
# Usage: gatling_version_minor <val name>
gatling_version_minor() {
  local digits="${1#gatling}"
  digits="${digits%Version}"

  echo "${digits:0:1}.${digits:1}"
}

# The number a version val is named after, used to keep the map entries in the order of the minors:
# the major being a single digit, comparing those numbers compares the minors
# Usage: gatling_version_key <val name>
gatling_version_key() {
  local minor

  minor="$(gatling_version_minor "$1")"

  # The major and the minor are padded apart: running the digits together would rank 4.0 below 3.16
  printf '%d%03d\n' "${minor%%.*}" "${minor##*.}"
}

# Print the versions a Map of GatlingVersionAxis.scala has to pin, as '<val name> <version>' lines,
# from the entries it already holds, read from stdin, and from the versions this run knows:
#  - an entry whose minor this run knows is pinned to that version
#  - an entry whose minor it does not know keeps the version it holds: a release moves its own minor
#    only, and the versions of the older ones are never looked up
#  - a minor newer than every pinned one gets a new line, which is how a new minor becomes supported
#  - a minor which is neither is left out, old minors of a module never having been supported
# Usage: <pinned entries> | pinned_versions <module>
pinned_versions() {
  local module="$1"
  local pinned_entries
  local newest_pinned=0
  local key
  local minor
  local version
  local found_version

  pinned_entries="$(cat)"

  while read -r key version; do
    if [[ -z "$key" ]]; then
      continue
    fi

    if [[ "$(gatling_version_key "$key")" -gt "$newest_pinned" ]]; then
      newest_pinned="$(gatling_version_key "$key")"
    fi

    found_version="$(awk -v minor="$(gatling_version_minor "$key")" '$1 == minor { print $2 }' \
      <<< "$(minor_versions "$module")")"

    echo "$key ${found_version:-$version}"
  done <<< "$pinned_entries"

  while read -r minor version; do
    key="$(gatling_version_val "$minor")"

    if [[ "$(gatling_version_key "$key")" -gt "$newest_pinned" ]]; then
      echo "$key $version"
    fi
  done < <(minor_versions "$module")
}

# Replace a version Map of GatlingVersionAxis.scala, recording the newest version it now pins when
# the Map actually changed. A project pinned for every supported minor is recorded once, by the
# newest of them, rather than once per minor.
# Usage: record_block_update <module> <pinned entries> <versions> <entries> <replace function> <argument>...
record_block_update() {
  local module="$1"
  local pinned_entries="$2"
  local versions="$3"
  local entries="$4"
  shift 4
  local key
  local version
  local old_version

  "$@" <<< "$entries"

  # Each minor whose version moved is reported on its own, named as stage one names it: reporting
  # the Map as a whole would name the newest minor even when an older one is what moved
  while read -r key version; do
    old_version="$(awk -v key="$key" '$1 == key { print $2 }' <<< "$pinned_entries")"

    if [[ "$old_version" != "$version" ]]; then
      record_update "$module-$(gatling_version_minor "$key")" "$old_version" "$version"
    fi
  done <<< "$versions"
}

# Replace the entries of a Map of GatlingVersionAxis.scala with the lines read from stdin. Every Map
# holds entries of the same shape, so the one to replace is found by its name rather than by them.
# Usage: <entries> | replace_map_entries <file> <map name>
replace_map_entries() {
  local file="$1"
  local map="$2"
  local entries

  entries="$(cat)"

  if ! grep --quiet --extended-regexp "^  private val $map = Map\\($" "$file"; then
    echo "Error: no '$map' Map found in $file." >&2
    return 1
  fi

  awk_entries="$entries" awk -v map="$map" '
      BEGIN { entries = ENVIRON["awk_entries"] }

      inside == 0 {
        print
        if ($0 ~ "^  private val " map " = Map\\($") {
          inside = 1
        }
        next
      }

      /^  \)/ {
        print entries
        print
        inside = 0
        next
      }

      { next }
    ' "$file" > "$file.new"
  mv -- "$file.new" "$file"
}

# Print the entries a Map of GatlingVersionAxis.scala holds, as '<val name> <version>' lines
# Usage: scala_map_entries <file> <map name>
scala_map_entries() {
  sed -n "/^  private val $2 = Map($/,/^  )$/p" "$1" \
    | sed -n 's|^    \(gatling[0-9]*Version\) -> "\([^"]*\)".*|\1 \2|p'
}

# Pin in a Map of GatlingVersionAxis.scala the versions a project publishes, the entries being keyed
# by the val of the matching Gatling minor
# Usage: update_scala_map <file> <map name> <module>
update_scala_map() {
  local file="$1"
  local map="$2"
  local module="$3"
  local pinned_entries
  local versions
  local count

  pinned_entries="$(scala_map_entries "$file" "$map")"
  versions="$(pinned_versions "$module" <<< "$pinned_entries")"

  if [[ -z "$versions" ]]; then
    echo "Error: no version of $module to pin in $map." >&2
    return 1
  fi

  # An entry is keyed by a version val rather than by a string, so a minor whose val does not exist
  # cannot be pinned: the vals name the supported Gatling versions, which a JVM release adds
  versions="$(while read -r key version; do
      if grep --quiet --extended-regexp "^  val $key = " "$file"; then
        echo "$key $version"
      else
        echo "Warning: $map cannot pin $key, which has no val yet." >&2
        record_note "$map could not pin $key, Gatling $(gatling_version_minor "$key") not being supported yet."
      fi
    done <<< "$versions")"

  # Only the last entry of a Map is left without a trailing comma
  count="$(wc -l <<< "$versions")"
  record_block_update "$module" "$pinned_entries" "$versions" \
    "$(awk -v count="$count" '{ printf "    %s -> \"%s\"%s\n", $1, $2, (NR < count ? "," : "") }' \
         <<< "$versions")" \
    replace_map_entries "$file" "$map"
}

# Add the row which builds the JavaScript probe of a Gatling minor, unless it is already there. The
# gatling-js version pinned for a minor is only used by that row: without it, the cloud has no probe
# to run the JavaScript simulations of that minor on.
# Usage: add_probe_js_row <file> <versions file> <major.minor>
add_probe_js_row() {
  local file="$1"
  local versions_file="$2"
  local minor="$3"
  local axis="Gatling${minor//./}"
  local probe="probe-js-${minor//./}"
  local pinned_entries
  local last_row

  if grep --quiet --extended-regexp "^ *\.gatlingJsRow\(${axis}[,)]" "$file"; then
    return 0
  fi

  # A minor which is not pinned has no version to build a probe with: either it is not supported
  # yet, which 'update_scala_map' already reported, or it is an old one which never was
  pinned_entries="$(scala_map_entries "$versions_file" gatlingJsVersions)"
  if ! grep --quiet "^$(gatling_version_val "$minor") " <<< "$pinned_entries"; then
    return 0
  fi

  # The row names the axis of the minor, so the build would not compile without it
  if ! grep --quiet --extended-regexp "^  val $axis: GatlingVersionAxis = " "$versions_file"; then
    echo "Warning: $file cannot build $probe, $axis not being defined yet." >&2
    record_note "${file##*/} could not get a $probe row, $axis not being defined yet."
    return 0
  fi

  # A row missing is the one of a new minor, so it goes last
  last_row="$(grep --line-number --extended-regexp '^ *\.gatlingJsRow\(Gatling[0-9]+, .*\)$' "$file" \
    | tail -n 1 \
    | cut -d ':' -f 1 || true)"

  if [[ -z "$last_row" ]]; then
    echo "Error: no 'gatlingJsRow' found in $file." >&2
    return 1
  fi

  awk -v last_row="$last_row" \
    -v row="    .gatlingJsRow($axis, name := \"$probe\", moduleName := \"$probe\")" \
    '{ print } NR == last_row { print row }' "$file" > "$file.new"
  mv -- "$file.new" "$file"

  record_note "Added the missing $probe row to ${file##*/}."
}

# gatling/frontline-cloud pins every supported gatling-js version rather than only the latest one
update_frontline_cloud() {
  local versions_file="back/project/src/main/scala/gatling/sbt/GatlingVersionAxis.scala"

  update_scala_map "$versions_file" gatlingJsVersions gatling-js
  update_scala_map "$versions_file" gatlingPostmanVersions gatling-postman-private

  # A minor which just became supported also needs a probe to be built for it
  add_probe_js_row "back/project/AppDefProbes.scala" "$versions_file" "$gatling_js_minor"

  # The simulations run on the GraalJS gatling-js is built against, which the cloud provides
  substitute_version_in_file "back/project/src/main/scala/gatling/sbt/Dependencies.scala" \
    "graal-js" "$graal_js_version" \
    "(lazy val graalJs = \"org\.graalvm\.polyglot\" % \"js\" % )\"[^\"]*\"" \
    "\\1\"$graal_js_version\""

  # The no-code export project, which only tracks the latest version and is never installed here
  (
    cd "back/nocode-export-projects/javascript-npm"
    update_package_json
  )
}

# gatling/gatling.io-doc documents the gatling-js version in a data file read by the pages, and
# compiles the JavaScript code samples against it.
# The Hugo modules are deliberately left alone: refreshing them updates more than gatling-js.
update_gatling_io_doc() {
  substitute_version_in_file "data/variables.toml" "gatling-js" "$gatling_js_version" \
    "^(gatlingJsVersion = )\"[^\"]*\"" \
    "\\1\"$gatling_js_version\""

  update_package_json

  # The npm dependencies are only refreshed when a version actually changed
  if [[ -z "$(git status --porcelain)" ]]; then
    echo "No version changed, skipping the npm command."
    return 0
  fi

  npm install --ignore-scripts --min-release-age=0
}

# Update every project depending on gatling-js
update_dependant_projects() {
  # The npm demo projects: gatling-postman shares the gatling-js version
  update_project "gatling/gatling-js-demo" "update_npm_projects"
  update_project "gatling/gatling-postman-demo" "update_npm_projects"

  # The protocol demo projects, whose JavaScript and TypeScript projects are the ones gatling-js
  # reaches: their Maven, Gradle and sbt projects are updated by the JVM releases
  update_project "gatling/gatling-grpc-demo" "update_npm_projects"
  update_project "gatling/gatling-mqtt-demo" "update_npm_projects"
  update_project "gatling/gatling-graphql-demo" "update_npm_projects"
  update_project "gatling/gatling-jdbc-demo" "update_npm_projects"
  update_project "gatling/gatling-kafka-demo" "update_npm_projects"

  # The QA simulations and the e-commerce demo tests, which also hold npm projects
  update_project "gatling/qa-simulations" "update_npm_projects"
  update_project "gatling/se-ecommerce-demo-gatling-tests" "update_npm_projects"

  # The cloud, which pins every supported version rather than only the latest one
  update_project "gatling/frontline-cloud" "update_frontline_cloud"

  # The documentation last, so that it only documents versions the projects above accepted
  update_project "gatling/gatling.io-doc" "update_gatling_io_doc"
}

echo
echo "## Stage 2: performing the updates"

: > "$updated_projects_file"
: > "$unchanged_projects_file"
: > "$skipped_projects_file"
: > "$failed_projects_file"

update_dependant_projects

# Report the outcome of every project, before the temporary directory is removed
echo
echo "## Summary"

echo
if [[ -s "$updated_projects_file" ]]; then
  echo "### Updated projects:"
  while read -r project pull_request; do
    # The pull request is missing in a dry run, no pull request being opened
    echo "  $project${pull_request:+ $pull_request}"
  done < "$updated_projects_file"
else
  echo "### No project updated."
fi

echo
if [[ -s "$unchanged_projects_file" ]]; then
  echo "### Projects which do not need updating:"
  while read -r project; do
    echo "  $project"
  done < "$unchanged_projects_file"
else
  echo "### Every project needed updating."
fi

if [[ -s "$skipped_projects_file" ]]; then
  echo
  echo "### Projects skipped, their branch already existing:"
  while read -r project; do
    echo "  $project"
  done < "$skipped_projects_file"
fi

if [[ -s "$failed_projects_file" ]]; then
  echo
  echo "### Failed projects:"
  while read -r project; do
    echo "  $project"
  done < "$failed_projects_file"

  # The run is a failure as a whole, so that the workflow notices the projects left behind
  exit 1
fi
