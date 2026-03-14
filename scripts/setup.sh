#!/bin/bash

# This script sets up the environment for the artifact.
# It installs dependencies for the root project and the obfuscators.

set -e

echo "====== SETTING UP ARTIFACT ENVIRONMENT ======"
echo ""

# 1. Install root dependencies
echo "--- Installing root dependencies ---"
npm install
echo "Root dependencies installed."
echo ""

# 2. Install js-confuser dependencies
echo "--- Installing js-confuser dependencies ---"
if [ -d "obfuscators/js-confuser" ]; then
    cd obfuscators/js-confuser
    npm install
    cd ../..
    echo "js-confuser dependencies installed."
else
    echo "Warning: obfuscators/js-confuser directory not found!"
fi
echo ""

# 3. Install javascript-obfuscator dependencies
echo "--- Installing javascript-obfuscator dependencies ---"
if [ -d "obfuscators/javascript-obfuscator" ]; then
    cd obfuscators/javascript-obfuscator
    npm install
    cd ../..
    echo "javascript-obfuscator dependencies installed."
else
    echo "Warning: obfuscators/javascript-obfuscator directory not found!"
fi
echo ""

echo "====== SETUP COMPLETE ======"
echo "You can now run './scripts/diff_testing.sh' to reproduce the results."
