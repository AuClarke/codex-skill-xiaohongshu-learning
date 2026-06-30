---
name: xiaohongshu-learning
description: Learn from Xiaohongshu/XHS posts, videos, comments, and search results through the user's logged-in foreground browser. Use when the user asks Codex to watch, study, summarize, collect links from, or extract actionable workflow lessons from Xiaohongshu content, especially when videos, screenshots, high-save posts, or interaction checks are required.
---

# Xiaohongshu Learning

## Core Rule

Use the user's foreground browser session for Xiaohongshu. Do not rely on static scraping when the user asks for logged-in, visible, or front-of-computer operation. Show the automation risk notice before CDP operations when using `web-access`.

## Workflow

1. Open or identify the Xiaohongshu tab.
2. Record the page title, final URL, visible title, author, date, interaction counts, body text, and high-value comments.
3. Preserve original Xiaohongshu links with full tokens when possible.
4. If the post contains video, read `<video>` metadata and sample frames at multiple timestamps. Use `scripts/sample_xhs_video_frames.mjs` when helpful.
5. Cross-check video frames with body text and comments. Do not summarize from the cover title alone.
6. Return:
   - What was learned
   - What is actionable for Codex or the user's workflow
   - What should become a skill, prompt, checklist, or automation
   - What seems like hype or does not fit the user
   - Links and interaction checks performed

## Interaction Checks

Minimum checks:

- Confirm the target page URL and title.
- Save or inspect at least one screenshot for visual content.
- For videos, sample 3-5 frames across the timeline or explain why sampling failed.
- For search results, state whether the visible metric appears to be likes, saves, comments, or a mixed interaction count.

## Boundaries

- Do not mass-open or rapidly scrape many Xiaohongshu pages.
- Do not close user-owned tabs unless explicitly asked.
- Do not claim exact save counts unless the page clearly labels them.
- If CDP authorization or login blocks access, ask the user to complete that step in Chrome.

## Script

Use `scripts/sample_xhs_video_frames.mjs <target-id> <output-dir>` to seek the first video element and save timestamped screenshots through the CDP proxy.
