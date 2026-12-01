# @usefultabs/plain-writing-check

Flag the mechanical tells of machine-written text in a draft. It points them out and never rewrites anything.

No runtime dependencies. Node 22 or later.

```sh
npm install @usefultabs/plain-writing-check
```

## Use

Point out the mechanical tells of machine-written text before you send a draft: long dashes,
"not just X, it's Y", chatbot filler, stock apologies, inflated words, stock transitions, "just"
in front of a step, emoji, hashtags, markdown in a plain message, and length.

It never rewrites. A pattern cannot tell whether a change would alter what the text says.

```sh
echo "Great question! Happy to help." | npx @usefultabs/plain-writing-check
```

The rules were adapted from public writing guides, credited in the source.

## Develop

```sh
node --test
```

This repository is exported from an upstream monorepo. See `CONTRIBUTING.md` for how pull
requests are handled, and `SECURITY.md` to report a vulnerability.
