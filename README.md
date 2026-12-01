# @usefultabs/plain-writing-check

Flag the mechanical tells of machine-written text in a draft, before you send it. It points them
out and never rewrites anything: a pattern cannot tell whether a change would alter what the text
says.

No runtime dependencies. Node 22 or later.

## Command line

```sh
echo "Great question! We leverage a seamless pipeline." | npx @usefultabs/plain-writing-check
# chatbot filler
# an inflated word
```

It reads the draft on stdin and prints one line per tell. It exits `0` when nothing was found and
`1` when something was, so it can gate a script or a commit hook.

## Library

```sh
npm install @usefultabs/plain-writing-check
```

```js
import { checkDraft } from '@usefultabs/plain-writing-check';

checkDraft('We leverage it.'); // ['an inflated word']
checkDraft('The export runs at noon.'); // []
```

`checkDraft(text)` returns a list of plain-words labels. An empty list means nothing mechanical
was found, not that the draft is good.

## What it flags

| Label | Example |
| --- | --- |
| a long dash (use a period or a comma) | "fast — and cheap" |
| a "not just X, it's Y" setup | "It's not just a tool, it's a platform" |
| chatbot filler | "Great question!", "I hope this helps", "Happy to help" |
| a stock apology | "We apologize for any inconvenience" |
| guessing how the sender feels | "I understand how frustrating this is" |
| an inflated word | delve, leverage, seamless, robust, pivotal, cutting-edge |
| a stock transition | a line starting "Moreover," or "Furthermore," |
| "just" in front of a step | "just click", "just reinstall" |
| an emoji | any pictograph |
| a hashtag | #productivity |
| markdown formatting | `**bold**` or a `#` heading in a plain message |
| <n> words (aim for under 90) | a draft over 120 words |

The rules were adapted from public writing guides, credited in the source.

## Status

`0.1.0`. See `CHANGELOG.md`.

This repository is exported from an upstream monorepo. See `CONTRIBUTING.md` for how pull
requests are handled, and `SECURITY.md` to report a vulnerability.
