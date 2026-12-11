# pink-garden

A cozy pink look for Claude Code in the Claude desktop and mobile apps: small flowers and butterflies tucked into the corners, readable text (WCAG AA) on every surface, and a look that darkens as the context window fills.

- **Bloom** (under 50% of the window): blush background, panel pink, raspberry accent.
- **Dusk** (50% to 85%): the same garden, a little deeper.
- **Storm** (85% and up): dark pink, soft rain and a few beetles.

"Full" is measured against the auto-compact point when auto-compact is on, otherwise the model's context window. The terminal and editors draw no theme; permission prompts, questions, code blocks and the message box keep the app's own look.

## Install

At the prompt of a terminal session:

```
/plugin install pink-garden --marketplace onyskivvita/pink-garden
```

From a shell:

```bash
claude plugin install pink-garden --marketplace onyskivvita/pink-garden
```

Answer `y` to add the marketplace, then pick the user scope so it loads in every session.

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `onyskivvita/pink-garden`, then Add plugin.

This repository is private: the install works only on a machine whose git can already read it from GitHub (an SSH key, or `gh auth login` then `gh auth setup-git`).
