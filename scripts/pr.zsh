#!/usr/bin/env zsh
# Turn your uncommitted changes into a pull request.
#
#   zsh scripts/pr.zsh                       # everything automatic
#   zsh scripts/pr.zsh -t "Add login page"   # with your own title
#   zsh scripts/pr.zsh -n                    # dry run: show what would happen
#   zsh scripts/pr.zsh -t "…" -F notes.md    # use a prepared description
#   bun run pr -- -t "…" -m "Why this change"  # same, through package.json
#
# pr-body.md (repo root, git-ignored): when it exists and no -F is given, it is the PR
# description. A first line "# Title" becomes the PR title (unless -t is given) and is not
# repeated in the description. Write the PR's information there. When the branch already
# has an open PR, the push updates it and its title and description are replaced with
# pr-body.md, so keep the file describing the whole PR (every commit on the branch).
#
# On the base branch (main): creates a new branch, commits all changes (tracked and
#   new files, .gitignore respected), pushes it and opens a PR against main.
# On another branch: commits there and pushes; opens a PR if the branch has none yet,
#   otherwise the existing PR is updated by the push.
#
# The title, branch name, commit message and PR description are generated from the
# changed files unless you pass your own. Needs git and gh (gh auth login).
#
# Personal files are never committed: TODO.md, plus any paths in PR_KEEP_LOCAL
# (space-separated, e.g. PR_KEEP_LOCAL="notes.md scratch/"). Their changes stay uncommitted.

emulate -L zsh
setopt err_exit pipe_fail no_unset extended_glob

# ---------------------------------------------------------------------- helpers

autoload -Uz colors && colors 2>/dev/null || true
info()  { print -P -- "%F{cyan}→%f $*" }
note()  { print -P -- "%F{yellow}ℹ%f $*" }
ok()    { print -P -- "%F{green}✓%f $*" }
fail()  { print -u2 -P -- "%F{red}✗%f $*"; exit 1 }

usage() {
	cat <<'EOF'
Usage: zsh scripts/pr.zsh [options]

  -t, --title TEXT       Commit subject, and the title of a new PR (default: from pr-body.md, else
                         generated). An existing PR takes its title from pr-body.md's "# Title".
  -m, --message TEXT     Summary paragraph for the PR description and commit body
  -F, --body-file FILE   Use this file as the PR summary (the file list is still added).
                         Default: pr-body.md in the repo root, if it exists ("# Title" on line 1 = PR title)
      --no-body-file     Ignore pr-body.md
  -b, --branch NAME      Branch name (default: pr/<date>-<title-slug>)
      --base BRANCH      Branch to merge into (default: the repo's default branch)
  -d, --draft            Open the PR as a draft
  -c, --check            Run `bun run check` (lint, typecheck, tests) before committing
  -r, --return           Switch back to the base branch afterwards
  -w, --web              Open the PR in the browser afterwards
      --reviewer USER    Request a review (repeatable)
      --allow-sensitive  Allow files that look like secrets (.env, keys) or are > 5 MB
  -n, --dry-run          Show what would happen; change nothing
  -h, --help             Show this help
EOF
}

slugify() {
	local s="${1:l}"
	s="${s//[^a-z0-9]##/-}"
	s="${s##-}"; s="${s%%-}"
	(( ${#s} > 40 )) && { s="${s[1,41]}"; s="${s%-*}" } # cut at a word boundary
	print -r -- "${s%%-}"
}

# ---------------------------------------------------------------------- options

local -a o_nobodyfile o_bodyfile o_title o_message o_branch o_base o_draft o_check o_return o_web o_reviewer o_allow o_dry o_help
zparseopts -D -E -F -- \
	t:=o_title -title:=o_title \
	m:=o_message -message:=o_message \
	F:=o_bodyfile -body-file:=o_bodyfile \
	-no-body-file=o_nobodyfile \
	b:=o_branch -branch:=o_branch \
	-base:=o_base \
	d=o_draft -draft=o_draft \
	c=o_check -check=o_check \
	r=o_return -return=o_return \
	w=o_web -web=o_web \
	-reviewer+:=o_reviewer \
	-allow-sensitive=o_allow \
	n=o_dry -dry-run=o_dry \
	h=o_help -help=o_help || { usage; exit 2 }

(( ${#o_help} )) && { usage; exit 0 }
(( $# )) && { print -u2 "Unexpected argument: $1"; usage; exit 2 }

local title="${o_title[-1]:-}"
local message="${o_message[-1]:-}"
local body_file="${o_bodyfile[-1]:-}"
if [[ -n "$body_file" ]]; then
	[[ -r "$body_file" ]] || { print -u2 "Cannot read --body-file: $body_file"; exit 2 }
	body_file="${body_file:A}"
fi
local branch="${o_branch[-1]:-}"
local base="${o_base[-1]:-}"
local dry=$(( ${#o_dry} > 0 ))
local -a reviewers=()
for (( i = 2; i <= ${#o_reviewer}; i += 2 )); do reviewers+=("${o_reviewer[i]}"); done

# ---------------------------------------------------------------------- checks

command -v git >/dev/null || fail "git is not installed"
command -v gh >/dev/null || fail "gh is not installed — brew install gh"
gh auth status >/dev/null 2>&1 || fail "gh is not signed in — run: gh auth login"

local root
root="$(git rev-parse --show-toplevel 2>/dev/null)" || fail "Not inside a git repository"
cd "$root"

# Default description: pr-body.md in the repo root (git-ignored), unless -F or --no-body-file.
local body_title=""
if [[ -z "$body_file" && ${#o_nobodyfile} -eq 0 && -r "$root/pr-body.md" && -s "$root/pr-body.md" ]]; then
	body_file="$root/pr-body.md"
fi
if [[ -n "$body_file" ]]; then
	local first_line; first_line="$(grep -m1 -v '^[[:space:]]*$' "$body_file" || true)"
	if [[ "$first_line" == "# "* ]]; then
		body_title="${first_line#\# }"
		[[ -z "$title" ]] && title="$body_title"
	fi
fi

git remote get-url origin >/dev/null 2>&1 || fail "No 'origin' remote — add one: git remote add origin <url>"
[[ -n "$(git config user.email || true)" ]] || fail "Set your git identity first: git config --global user.email you@example.com"

local gitdir; gitdir="$(git rev-parse --git-dir)"
[[ -e "$gitdir/MERGE_HEAD" || -d "$gitdir/rebase-merge" || -d "$gitdir/rebase-apply" || -e "$gitdir/CHERRY_PICK_HEAD" ]] \
	&& fail "A merge, rebase or cherry-pick is in progress — finish or abort it first"

local current; current="$(git branch --show-current)"
[[ -n "$current" ]] || fail "You are not on a branch (detached HEAD) — switch to one first"

if [[ -z "$base" ]]; then
	base="$(gh repo view --json defaultBranchRef -q .defaultBranchRef.name 2>/dev/null || true)"
	[[ -n "$base" ]] || base="$(git symbolic-ref -q --short refs/remotes/origin/HEAD 2>/dev/null | sed 's|^origin/||' || true)"
	[[ -n "$base" ]] || base="main"
fi

# ---------------------------------------------------------------------- what changed
# Stage into a temporary index so the analysis (and --dry-run) never touches yours.

local -a keep_local=(TODO.md ${=${PR_KEEP_LOCAL:-}})
local -a add_paths=(. ${keep_local/#/:!})

local tmp_index; tmp_index="$(mktemp -t pr-index.XXXXXX)"
trap 'rm -f "$tmp_index"' EXIT
GIT_INDEX_FILE="$tmp_index" git read-tree HEAD
GIT_INDEX_FILE="$tmp_index" git add -A -- $add_paths
local -a changes
changes=("${(@f)$(GIT_INDEX_FILE="$tmp_index" git diff --cached --name-status -M HEAD)}")
changes=(${changes:#})
(( ${#changes} )) || fail "No uncommitted changes to put in a pull request"
local -a kept; kept=("${(@f)$(git status --porcelain -- $keep_local 2>/dev/null)}"); kept=(${kept:#})
(( ${#kept} )) && info "Leaving uncommitted (kept local): ${(j:, :)${(@)kept#???}}"

local -a added modified deleted renamed paths
local line st p1 p2
for line in $changes; do
	st="${line%%$'\t'*}"; p1="${${line#*$'\t'}%%$'\t'*}"; p2="${line##*$'\t'}"
	case "$st" in
		A*) added+=("$p1"); paths+=("$p1") ;;
		D*) deleted+=("$p1"); paths+=("$p1") ;;
		R*) renamed+=("$p1 → $p2"); paths+=("$p2") ;;
		*)  modified+=("$p1"); paths+=("$p1") ;;
	esac
done

# Refuse likely secrets and very large files.
local -a risky
local f size
for f in ${added} ${modified} ${renamed##* → }; do
	case "${f:t}" in
		.env.example|.env.sample|.env.template) ;;
		.env|.env.*|*.pem|*.key|*.p12|*.pfx|id_rsa*|id_ed25519*|*.keystore|credentials*.json|*secret*|*.sqlite|*.sqlite3|*.db)
			risky+=("$f  (looks sensitive)") ;;
	esac
	if [[ -f "$f" ]]; then
		size=$(wc -c < "$f" | tr -d ' ')
		(( size > 5 * 1024 * 1024 )) && risky+=("$f  ($(( size / 1024 / 1024 )) MB)")
	fi
done
if (( ${#risky} )) && (( ! ${#o_allow} )); then
	print -u2 -P "%F{red}✗%f These files would be committed but look sensitive or are very large:"
	for f in $risky; do print -u2 -r -- "   $f"; done
	print -u2 "  Add them to .gitignore, or re-run with --allow-sensitive if they belong in git."
	exit 1
fi

# ---------------------------------------------------------------------- title, branch, description

if [[ -z "$title" ]]; then
	if (( ${#paths} == 1 )); then
		case "${changes[1]}" in
			A*) title="Add ${paths[1]}" ;;
			D*) title="Remove ${paths[1]}" ;;
			R*) title="Rename ${renamed[1]}" ;;
			*)  title="Update ${paths[1]}" ;;
		esac
	else
		# Group by area (src/<dir> for source files, else the top-level folder), most-changed first.
		# Root files (lockfile, README, package.json…) only count when nothing else changed.
		local -A count; local -a areas; local a
		for f in $paths; do
			if [[ "$f" == src/*/* ]]; then a="src/${${f#src/}%%/*}"
			elif [[ "$f" == */* ]]; then a="${f%%/*}"
			else a="root files"; fi
			count[$a]=$(( ${count[$a]:-0} + 1 ))
		done
		(( ${#count} > 1 )) && unset 'count[root files]'
		areas=("${(@f)$(for a in ${(k)count}; do print -r -- "${count[$a]}"$'\t'"$a"; done | sort -t$'\t' -k1,1nr -k2,2 | cut -f2)}")
		local verb="Update"
		(( ${#added} == ${#paths} )) && verb="Add"
		(( ${#deleted} == ${#paths} )) && verb="Remove"
		if (( ${#areas} <= 3 )); then
			title="$verb ${(j:, :)areas}"
		else
			title="$verb ${(j:, :)areas[1,3]} (+$(( ${#areas} - 3 )) more)"
		fi
	fi
fi

local on_base=0
[[ "$current" == "$base" ]] && on_base=1

if (( on_base )); then
	if [[ -z "$branch" ]]; then
		branch="pr/$(date +%Y%m%d-%H%M)-$(slugify "$title")"
		local candidate="$branch" n=2
		while git show-ref --verify --quiet "refs/heads/$candidate" || git ls-remote --exit-code --heads origin "$candidate" >/dev/null 2>&1; do
			candidate="$branch-$n"; (( n++ ))
		done
		branch="$candidate"
	else
		git check-ref-format --branch "$branch" >/dev/null 2>&1 || fail "Invalid branch name: $branch"
		git show-ref --verify --quiet "refs/heads/$branch" && fail "Branch '$branch' already exists"
	fi
else
	[[ -z "$branch" || "$branch" == "$current" ]] || fail "You are on '$current'; -b only applies when starting from '$base'"
	branch="$current"
fi

local stat
stat="$(GIT_INDEX_FILE="$tmp_index" git diff --cached --stat=100 HEAD | tail -n 30)"

section() { # title, items...
	local heading="$1"; shift
	(( $# )) || return 0
	print "**$heading** ($#)"
	print -l -- "- \`${^@}\`"
	print
}

# The description from the body file, without its "# Title" line.
local summary_text=""
if [[ -n "$body_file" ]]; then
	if [[ -n "$body_title" ]]; then
		summary_text="$(awk 'found { print; next } /^# / { found = 1; next } NF { found = 1; print }' "$body_file")"
	else
		summary_text="$(<"$body_file")"
	fi
fi

local body
body="$(
	if [[ -n "$body_file" ]]; then
		print -r -- "$summary_text"
		print
		print "## Files"
	else
		print "## Summary"
		print
		print -r -- "${message:-Changes from \`$current\` turned into a pull request by \`scripts/pr.zsh\`.}"
		print
		print "## Changes"
	fi
	print
	section "Added" $added
	section "Modified" $modified
	section "Renamed" $renamed
	section "Deleted" $deleted
	print "<details><summary>Diff stat</summary>"
	print
	print '```'
	print -r -- "$stat"
	print '```'
	print
	print "</details>"
)"

local commit_msg="$title"
[[ -n "$message" ]] && commit_msg+=$'\n\n'"$message"
commit_msg+=$'\n\n'"$(print -l -- "${changes[@]//$'\t'/ }")"

# Is the local base ahead of / behind GitHub?
local ahead=0 behind=0
if git fetch -q origin "$base" 2>/dev/null && git show-ref --verify --quiet "refs/remotes/origin/$base"; then
	ahead=$(git rev-list --count "origin/$base..HEAD")
	behind=$(git rev-list --count "HEAD..origin/$base")
fi

# Does the branch already have an open PR? (Then the push updates it.)
local existing_url=""
(( on_base )) || existing_url="$(gh pr view "$current" --json url,state -q 'select(.state == "OPEN") | .url' 2>/dev/null || true)"

# ---------------------------------------------------------------------- summary

print
info "Title:   $title"
info "Branch:  $branch$( (( on_base )) && print " (new, from $base)" || print " (current branch)")"
info "Base:    $base"
[[ -n "$body_file" ]] && info "Body:    ${body_file#$root/}"
if [[ -n "$existing_url" ]]; then
	info "PR:      $existing_url (open — the push updates it)"
	[[ -n "$body_file" ]] && note "Its description$([[ -n "$body_title" ]] && print " and title") will be replaced with ${body_file#$root/}"
fi
info "Files:   ${#paths} (${#added} added, ${#modified} modified, ${#renamed} renamed, ${#deleted} deleted)"
(( on_base && ahead > 0 )) && note "$ahead local commit(s) on $base are not on GitHub yet — they will be part of this PR"
(( behind > 0 )) && note "origin/$base has $behind newer commit(s); the PR may need 'git pull' / a rebase later"
(( ${#risky} )) && note "Including sensitive-looking files (--allow-sensitive)"
print

if (( dry )); then
	print -- "----- PR description -----"
	print -r -- "$body"
	print -- "--------------------------"
	ok "Dry run — nothing was changed"
	exit 0
fi

# ---------------------------------------------------------------------- checks (optional)

if (( ${#o_check} )); then
	info "Running bun run check"
	bun run check || fail "Checks failed — nothing was committed"
fi

# ---------------------------------------------------------------------- branch, commit, push, PR

if (( on_base )); then
	info "Creating branch $branch"
	git switch -q -c "$branch"
fi

git add -A -- $add_paths
if ! git commit -q -F - <<<"$commit_msg"; then
	git reset -q
	(( on_base )) && { git switch -q "$base"; git branch -q -D "$branch"; }
	fail "Commit failed (see above) — your changes are back on $current, uncommitted"
fi
ok "Committed $(git rev-parse --short HEAD)"

info "Pushing $branch"
git push -q -u origin "$branch" || fail "Push failed — the commit is on branch $branch; fix the problem and run: git push -u origin $branch"

local url
url="$(gh pr view "$branch" --json url,state -q 'select(.state == "OPEN") | .url' 2>/dev/null || true)"
if [[ -n "$url" ]]; then
	ok "Updated existing pull request: $url"
	if [[ -n "$body_file" ]]; then
		# pr-body.md describes the whole PR: refresh its title and description too.
		local -a edit_args=(--body "$summary_text")
		[[ -n "$body_title" ]] && edit_args+=(--title "$body_title")
		if gh pr edit "$branch" "${edit_args[@]}" >/dev/null; then
			ok "Description$([[ -n "$body_title" ]] && print " and title") updated from ${body_file#$root/}"
		else
			note "Could not update the description; run: gh pr edit $branch --body-file ${body_file#$root/}"
		fi
	fi
else
	info "Opening pull request"
	local -a pr_args=(--base "$base" --head "$branch" --title "$title" --body "$body")
	(( ${#o_draft} )) && pr_args+=(--draft)
	for f in $reviewers; do pr_args+=(--reviewer "$f"); done
	url="$(gh pr create "${pr_args[@]}")" || fail "Could not open the PR — the branch is pushed; try: gh pr create --head $branch"
	ok "Pull request: $url"
fi

(( ${#o_web} )) && gh pr view "$branch" --web >/dev/null 2>&1 || true

if (( ${#o_return} )) && (( on_base )); then
	git switch -q "$base"
	ok "Back on $base"
else
	note "You are on $branch. After the PR is merged: git switch $base && git pull"
fi
