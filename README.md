# Dopamine Duo

Dopamine Duo is Claire Savoie and Luke's brand for neurodivergence-friendly routines and spaces. It is spun off from Claire's earlier business, Dopamine Decor (Dopamine Decor Co).

The homepage is `src/pages/index.astro`. Copy draft: [content/homepage-draft.md](content/homepage-draft.md). Style notes: [content/style-guide.md](content/style-guide.md).

## Adding a post

Add a Markdown file in `src/content/posts/`. The file name is the URL: `src/content/posts/note.md` is published at `/thoughts/note`.

Frontmatter:

- `title` (required): string
- `date` (required): date, for example `2026-12-05`
- `author` (optional): string
- `draft` (optional): boolean, defaults to `false`. Set `draft: true` to leave the post out of the build.

`src/content/posts/_example.md` is a draft that shows this format. A file whose name starts with `_` is ignored.

Merging to main publishes it live. A post that is not a draft goes out with that deploy.

## Adding a community resource

Add an entry to `communityResources` in `src/data/resources.ts` with `name`, `url`, `category` (`'Community tool'` or `'Research'`), `description`, and optional `meta` and `cta` fields. Entries render on `/resources` (`src/pages/resources.astro`).

## Sample signup and the paperback

`src/config.ts` holds the two links the Playbook section uses.

- `SUBSCRIBE_URL` is the full newsletter endpoint. It points at the Coach Claire production site, `https://coachclaireatl.vercel.app/api/dopamine-duo/subscribe` (the origin in that site’s own links). That path is Dopamine Duo’s list. Change this one constant if that domain moves.
- `BUY_URL` is the paperback checkout link. Leave it as `""` while there is no checkout page. The Playbook section then keeps the “Coming soon” label. When `BUY_URL` is a URL, that label is replaced by a “Buy the paperback” button.

`public/free-sample.pdf` is the 7-page free sample. The download buttons use `/free-sample.pdf`. To change the file, replace `public/free-sample.pdf` and keep that file name.
