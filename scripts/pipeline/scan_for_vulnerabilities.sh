#!/bin/bash

rm -rf npm_install_output.txt
touch npm_install_output.txt

npm install >> npm_install_output.txt 2>&1

search_term=", [0-9]{1,6} high)"

if grep -REo "$search_term" npm_install_output.txt
then
  if ! grep -o "found 0 vulnerabilities" npm_install_output.txt
  then
    echo "Yes, security vulnerabilities found."
  fi
fi

echo "No, security vulnerabilities found."