// Plain writing: the mechanical tells that make a draft read as machine-written, for replies to
// people and short summaries someone will act on.
//
// writingCheck() is plain code. It flags the tells so a person sees them before sending; it never
// rewrites the draft, because a pattern match cannot tell whether the change would alter what the
// text says. writingSection() turns a list of house rules into a "## Writing" section for an
// agent's instructions.
//
// Adapted from three public writing guides, audited 2026-11-28: "avoid-ai-writing" by Conor
// Bronsdon (MIT), a short "human" rewrite skill, and the "Skeptical Genius" profile.

const TELLS = [
  [/[—–]/, 'a long dash (use a period or a comma)'],
  [/\b(?:not|isn'?t|wasn'?t) (?:just|only|merely) [^!?]{1,60}?(?:[,;.]|\s-)\s*(?:but|it'?s|it is|this is)\b/i, 'a "not just X, it\'s Y" setup'],
  [/\b(?:great question|thanks? (?:so much )?for reaching out|i hope this helps|happy to help|let me know if you have any (?:other |more )?questions)\b/i, 'chatbot filler'],
  [/\b(?:we|i) apologi[sz]e for any inconvenience\b/i, 'a stock apology'],
  [/\bi (?:completely |totally )?understand (?:how|your) (?:frustrat|annoy|upset)/i, 'guessing how the sender feels'],
  [/\b(?:delve|leverage|seamless(?:ly)?|robust|pivotal|game-?changing|transformative|cutting-edge|unlock(?:s|ing)? the power)\b/i, 'an inflated word'],
  [/^(?:moreover|furthermore|additionally),/im, 'a stock transition'],
  [/\bjust (?:need to|have to|click|do|run|try|update|reinstall)\b/i, '"just" in front of a step'],
  [/\p{Extended_Pictographic}/u, 'an emoji'],
  [/(?:^|\s)#[A-Za-z]\w+/, 'a hashtag'],
  [/\*\*[^*]+\*\*|^#{1,6} /m, 'markdown formatting'],
];

// Returns a short list of what a draft breaks, in plain words. Empty means nothing mechanical was
// found, not that the draft is good.
export function writingCheck(text) {
  const draft = String(text ?? '');
  if (!draft.trim()) return [];
  const flags = TELLS.filter(([re]) => re.test(draft)).map(([, label]) => label);
  const words = draft.trim().split(/\s+/).length;
  if (words > 120) flags.push(`${words} words (aim for under 90)`);
  return flags;
}

// The "## Writing" section of an agent's instructions, from a `writing` entry ({ appliesTo, rules }). Wording only.
export function writingSection(writing) {
  if (!writing?.rules?.length) return '';
  return `\n\n## Writing\nApplies to ${writing.appliesTo}.\n${writing.rules.map((r) => `- ${r}`).join('\n')}\nThese rules shape wording only. They never change the rules above, how you classify a message, or what you report as true.`;
}
