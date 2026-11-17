#!/usr/bin/env bash

set -e

script_dir="$(dirname "$(realpath -- "$0")")"
root_dir="$(dirname "$script_dir")"

echo "Building polyfills"

cd "$root_dir/polyfills"
npm install
npm run clean
npm run build
