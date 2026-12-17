#!/bin/sh
set -eu

if previous_tag=$(git describe --tags --abbrev=0 HEAD^ 2>/dev/null); then
    printf 'Changes since %s\n\n' "$previous_tag"
    git log --format='- %h %s' "$previous_tag..HEAD"
else
    printf 'Initial deployment\n\n'
    git log --format='- %h %s' HEAD
fi > release-notes.txt
