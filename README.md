# kenny-sieu-portfolio

My portfolio. The home page is an editing timeline: each project is a clip, and the playhead scrubs through them. 

Built with React and Vite, with plain CSS and no UI library.

## Run it

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site, with dashed placeholders for missing content |
| `npm run check` | Lists what's still missing before launch |
| `npm run build` | Production build in `dist` |

## Edit it

- **Text, links and dates:** `src/content.js`
- **Pictures and video:** drop files into `src/media`. The names are listed in `src/media/README.md`.
- **Project card text:** `src/components/Work.jsx`
- **Colors:** the variables at the top of `src/styles.css`, and each project's `color` in `src/content.js`

Links and dates left as `null` stay hidden on the live site. Empty picture and video spots still show as gray boxes, so fill those before sharing.

Tool logos come from [Simple Icons](https://simpleicons.org).
