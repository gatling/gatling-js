#!/usr/bin/env bash

set -e

script_dir="$(dirname "$(realpath -- "$0")")"
root_dir="$(dirname "$script_dir")"

# Install and build polyfills
"$script_dir/build-polyfills.sh"

# Publish JVM adapter
"$script_dir/build-jvm.sh"

# Install and link js
cd "$root_dir/js"
npm install
"$script_dir/build-js.sh"

# Install js-simulation
cd "$root_dir/js-simulation"
# Multiple packages MUST be linked all at once (executing 'npm link <pkg>' again will remove previous links...):
npm link "@gatling.io/cli" "@gatling.io/core" "@gatling.io/http" "@gatling.io/browser" "@gatling.io/graphql" "@gatling.io/jdbc" "@gatling.io/jms" "@gatling.io/grpc" "@gatling.io/kafka" "@gatling.io/mqtt"
npm run build # Make sure that js-simulation build works

# Install ts-simulation
cd "$root_dir/ts-simulation"
# Multiple packages MUST be linked all at once (executing 'npm link <pkg>' again will remove previous links...):
npm link "@gatling.io/cli" "@gatling.io/core" "@gatling.io/http" "@gatling.io/browser" "@gatling.io/graphql" "@gatling.io/jdbc" "@gatling.io/jms" "@gatling.io/grpc" "@gatling.io/kafka" "@gatling.io/mqtt"
npm run build # Make sure that ts-simulation build works
