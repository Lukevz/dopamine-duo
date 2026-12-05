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
