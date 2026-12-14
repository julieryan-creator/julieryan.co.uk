// Site-wide settings and homepage copy. Edit here, not in the templates.

export const site = {
  name: 'Julie Ryan',
  url: 'https://julieryan.co.uk',
  description:
    'Julie Ryan builds side projects with Claude Code and writes about what she learns along the way.',
  locale: 'en_GB',

  // Homepage intro. The headline is the big line; `headlineAccent` is set in the serif italic.
  // PLACEHOLDER: the intro line is still an open question in SPEC.md.
  intro: {
    kicker: 'Hello',
    headline: 'I like taking things apart to',
    headlineAccent: 'see how they tick.',
    body: "I'm Julie, a growth PM who builds side projects with Claude Code. Some are useful, some are experiments, all of them taught me something. Here's what I'm making and thinking about.",
  },

  links: {
    github: 'https://github.com/julieryan-creator',
    // Set to the full profile URL to show LinkedIn in the header and footer.
    linkedin: '' as string,
  },
};
