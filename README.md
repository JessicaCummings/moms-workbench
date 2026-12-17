# Mom's Workbench

Free craft tools, downloads and lessons for Mom. She never touches the code: she just opens the website link.

**Live site:** https://jessicacummings.github.io/moms-workbench/

## How the files are organized

```
moms-workbench/
├── index.html            ← the home page (layout, tabs, search)
├── drops.js              ← the list of everything on the site  ✏️ EDIT THIS WEEKLY
├── README.md             ← this note (GitHub shows it on the repo page, not on the site)
├── .nojekyll             ← tells GitHub to serve the files as-is (leave it alone)
├── images/               ← pictures for the app tiles (add one per new tool)
│   └── howto/            ← the "Show me how" moving pictures
├── shared/               ← pieces every page uses (leave alone)
│   ├── site.css, bar.js  ← sticky top bar, search, breadcrumb, light/dark, "Show me how"
│   └── cutout/           ← the background remover (runs on mom's computer, ~45 MB, downloads once)
├── converter/            ← Picture Changer (linked from the home page)
├── material-helper/      ← Material Helper (vinyl + transfer tape picker)
├── lessons/              ← one folder per how-to page (Flipp, passwords, fonts)
└── picture-changer/      ← Picture Changer, installable Windows app version
    ├── index.html
    ├── manifest.webmanifest   (app name + icons for "Install")
    ├── sw.js                  (lets it open without internet)
    └── icon-*.png
```

Each tool lives in its own folder with an `index.html` inside. That keeps its address short:
`.../moms-workbench/converter/` instead of `.../converter.html`.

| File | Do you edit it? |
|---|---|
| `drops.js` | **Yes, this is the only one.** |
| `index.html` | Rarely (only for layout changes) |
| Everything in a tool folder | No |

## Adding something new (weekly routine, right on github.com)

1. Open `drops.js` on GitHub and click the pencil icon (Edit).
2. Copy one `{ ... }` block and paste it at the top of the list. Keep the comma between blocks.
3. Change the date, title, sentence and link. The whole tile is clickable, so there are no button words to write. If the page sends her to another website, add `outside: true` to show a small arrow. For a video, add the YouTube id (the part after `watch?v=`). For a tile picture, upload it to `images/` and set `image: "images/your-file.png"`.
4. Click **Commit changes** (commit straight to `main`).
5. Wait about a minute, then refresh the live site. The **Actions** tab shows a green check when it's live.

If the site stops showing items after an edit, the usual cause is a missing comma or quote in `drops.js`. Open the file's **History** to compare with the last working version.
