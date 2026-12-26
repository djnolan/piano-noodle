#!/usr/bin/env bash
# Update the gh-pages branch, which GitHub Pages serves.
#
#   scripts/publish.sh publish <branch>   main goes to the site root,
#                                         any other branch to preview/<branch>/
#   scripts/publish.sh remove <branch>    take a branch's preview down
set -euo pipefail

action=$1
branch=$2
slug=$(printf '%s' "$branch" | tr -cs 'A-Za-z0-9._-' '-')
version=$(git rev-parse --short HEAD)
source_dir=$PWD/site
pages=$(mktemp -d)

update_files() {
  if [[ $branch == main ]]; then
    [[ $action == publish ]] || return 0
    find . -mindepth 1 -maxdepth 1 ! -name .git ! -name preview -exec rm -rf {} +
    target=.
  else
    target=preview/$slug
    rm -rf "$target"
    [[ $action == publish ]] || return 0
    mkdir -p "$target"
  fi
  cp -R "$source_dir/." "$target"
  find "$target" -maxdepth 1 \( -name '*.html' -o -name '*.js' \) -exec sed -i "s/?v=dev/?v=$version/g" {} +
  touch .nojekyll
}

git worktree add --quiet --detach "$pages"
cd "$pages"

# Another branch may publish at the same moment, so start over if the push loses.
for attempt in 1 2 3 4 5; do
  if git ls-remote --exit-code origin refs/heads/gh-pages >/dev/null; then
    git fetch --quiet origin gh-pages
    git checkout --quiet --force --detach FETCH_HEAD
  else
    git checkout --quiet --orphan "gh-pages-start-$attempt"
    git rm -rfq .
  fi
  update_files
  git add -A
  if git diff --cached --quiet; then
    echo "Nothing to change."
    exit 0
  fi
  git commit --quiet -m "$action $branch at $version"
  if git push origin HEAD:refs/heads/gh-pages; then
    exit 0
  fi
  sleep $((attempt * 2))
done
echo "Could not push to gh-pages." >&2
exit 1
