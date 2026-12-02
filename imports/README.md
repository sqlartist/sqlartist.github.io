# Don't upload your Medium export here

This repository is public. A Medium export holds your email address, login IP
addresses, reading history and drafts, and anything uploaded here stays visible
in the repository's history even after it's deleted.

Medium's feed only sends the opening of member-only stories, so the daily sync
keeps those as hidden drafts until the full text arrives. To fill them in:

1. On Medium, go to **Settings → Security and apps → Download your information**
   and save the zip on your own PC.
2. Import it locally with `node scripts/import-medium-export.mjs <export>/posts --fill`
   and push only the stories. The zip itself never leaves your PC.

Or open the story in Pages CMS, paste the full text over the opening, untick
Draft and save.
