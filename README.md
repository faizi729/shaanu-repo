# Shahanawaz Khan Portfolio

Portfolio website for Shahanawaz Khan, Senior Technical Artist.

## Update Vimeo Videos

Project content lives in `app/data/projects.ts`.

To add a Vimeo video:

1. Open the individual Vimeo video page.
2. Copy the full URL, for example `https://vimeo.com/123456789`.
3. Paste it into the matching project's `vimeoUrl` field.
4. Add or adjust the project's `categories` if needed.
5. Optional: add a `thumbnail` URL. If you leave it blank, the site uses Vimeo's thumbnail through `https://vumbnail.com/<video-id>.jpg`.

Example:

```ts
{
  title: "AR Product Visualization App",
  vimeoUrl: "https://vimeo.com/123456789",
  categories: ["Featured", "AR"],
}
```

After editing, run:

```bash
npm run build
npm test
```

## Update Resume

Replace `public/Shahanawaz_Khan_Technical_Artist_01.pdf` with the latest PDF resume. The resume button already points to that file.

## Main Files

- `app/page.tsx`: homepage layout and interactions.
- `app/data/projects.ts`: profile, experience, skills, project data, and Vimeo links.
- `app/case-studies/[slug]/page.tsx`: dynamic case-study pages generated from project data.
- `app/globals.css`: visual design system.
