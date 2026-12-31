# Đào Quang Thiết | Frontend Software Engineer Portfolio

[![Next.js](https://img.shields.io/badge/Framework-Next.js%2016-black?style=flat&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%204-06B6D4?style=flat&logo=tailwindcss)](https://tailwindcss.com/)

Portfolio of **Đào Quang Thiết**, a Frontend Software Engineer with 4+ years of experience building web applications with React.js, Next.js, and TypeScript.

![Portfolio hero section](/public/portfolio_hero_section.png)

## Features

- **Portfolio assistant**: a rule-based chatbot that answers questions about experience, projects, and skills.
- **SEO**: JSON-LD structured data, Open Graph/Twitter cards, sitemap, and semantic HTML.
- **Responsive UI**: experience timeline, project gallery, and Framer Motion animations.

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| Frameworks | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, Framer Motion |
| Icons | Lucide React |

## Updating Content

CV content (contact details, jobs, projects, skills, education) lives in `src/lib/portfolio.ts`. The page sections, chatbot, and structured data read from it. The hero text is in `src/components/Hero.tsx`, and the CV file is `public/daoquangthiet.pdf`.

## Local Development

```bash
git clone https://github.com/DaoQuangThiet/portfolio-dev.git
cd portfolio-dev
npm install
npm run dev
```

## Deployment

`npm run build` creates a static export in `out/`. Netlify provides the site URL automatically through its `URL` variable. For any other host, set `NEXT_PUBLIC_SITE_URL` at build time.

## Contact

- Email: info.quangthietdev@gmail.com
- LinkedIn: [quangthietdev](https://www.linkedin.com/in/quangthietdev/)
- GitHub: [DaoQuangThiet](https://github.com/DaoQuangThiet)
- Website: [beacons.ai/daoquangthiet](https://beacons.ai/daoquangthiet)

## Credits

Based on the portfolio template by [Shashidhar Naik](https://github.com/shashi089/portfolio), released under the MIT License.
