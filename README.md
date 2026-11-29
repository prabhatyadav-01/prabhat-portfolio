# Prabhat's portfolio

Edit the Markdown files in a text editor, then run the build command to update the website. Python 3.9 or newer is enough. There are no packages to install.

| To update | Open |
| --- | --- |
| A project and its homepage card | `projects/<project-name>/story.md` |
| Activities | `content/activities.md` |
| Hackathons | `content/hackathons.md` |
| Name and social links | `dist/profile.js` |

## Add a project

1. Create a folder under `projects/` using lowercase letters and hyphens, such as `line-following-robot`. Its name becomes part of the project URL, so keep it stable once published.
2. Create `story.md` inside it. Copy the example below and replace the sample text with your project details.
3. Add the referenced files beside `story.md` and run the build. It creates the project card and its separate page automatically.

```markdown
# Line-Following Robot
November 2026 · Robotics
A short sentence about what the project does.

## Overview
Explain the problem you worked on and what you built.

## How it works
Describe the main parts and how they work together.

## Gallery
![Side view of the robot and its sensors](robot.jpg)

## Demo
![The robot following the test track](demo.mp4)

## Team
List the actual contributors and their roles.
```

- Keep the date and category on the second line and the single-line card summary immediately after. Each `## Heading` becomes a tab. Leave out tabs you do not need.
- Add `cover.webp` for the card and story cover. Add `cover-caption.txt` for the story cover caption.
- Add `card.webp` if you want a separate static homepage image. To enable the hover slideshow, use `cover.webp`, skip `card.webp`, and put preview images in `preview/`. Files play in filename order.
- Use a standalone link such as `[View the source](https://example.com)` for project links and externally hosted certificates or presentations. Write one paragraph or media reference per line. Use exact filenames and descriptive image text.
- See `projects/ai-robotic-arm/` and `projects/smart-queue/` for working examples.

## Add an activity or hackathon

Open `content/activities.md` or `content/hackathons.md` and add a block like this below the comment. Each heading starts a new entry, and entries appear in file order.

```markdown
## Event name
Month Year · Organiser or venue
Describe what you contributed, built, or learned.
[Event page](https://example.com)
```

The date, description, and link are optional. Use a new line for each. For hackathons, include a result or award only if you received it.

## Build and preview

From the portfolio folder, run:

```sh
python3 build_journal.py
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/) and check the project card, project tabs, and both participation tabs. Run the build again after each edit, then refresh the preview. Press **Ctrl+C** to stop the server. On Windows, use `py -3` in place of `python3` if that is how you run Python.

Commit your Markdown and media changes together with the updated generated files in `dist/`. Publish `dist/` when ready. The builder rewrites the project pages and the homepage blocks marked `project-cards`, `activity-entries`, and `hackathon-entries`. Make content edits in the Markdown files so they carry forward to the next build.
