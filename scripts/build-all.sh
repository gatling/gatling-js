#!/usr/bin/env bash

set -e

script_dir="$(dirname "$(realpath -- "$0")")"
root_dir="$(dirname "$script_dir")"

"$script_dir/build-polyfills.sh"

"$script_dir/build-jvm.sh"

"$script_dir/build-js.sh"

# Rebuild js-simulation
cd "$root_dir/js-simulation"
npm run build

# Rebuild ts-simulation
cd "$root_dir/ts-simulation"
npm run build
