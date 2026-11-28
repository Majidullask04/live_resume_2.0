# Majidulla SK Live Resume

A recruiter-first resume for AI full-stack engineering, cloud platforms, and DevSecOps.
Review experience, projects, technical skills, education, credentials, and direct contact links.

Live site: [https://live-resume-2-0.vercel.app](https://live-resume-2-0.vercel.app)

## Architecture

The site is a single-page React and TypeScript application built with Vite. Resume content is maintained in `src/data.ts`; reusable dialogs provide project architecture details, resume preview, section navigation, and contact links. Styling uses the Vantage OKLCH tokens in `src/tokens.css` and shared base rules in `src/base.css`. The production PDF is served from `public/resume.pdf`.

The projects section also loads the public GitHub profile and latest non-fork repositories from GitHub's REST API. It refreshes when a visitor opens the site, every 15 minutes while the page is open, and on demand with the **Refresh** button. New public repositories and profile bio/count changes appear without editing the resume data or rebuilding/redeploying the site. This uses GitHub's unauthenticated public API, so updates may pause temporarily if its public rate limit is reached.

The hero uses a licensed animated GLB astronaut, an original SVG landscape with scroll parallax, and a cycling headline. Required attribution and source-code license notices are in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

## Local development

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

## Contact

- Email: [majidullask04@gmail.com](mailto:majidullask04@gmail.com)
- Phone: [+91 62944 12062](tel:6294412062)
- GitHub: [github.com/Majidullask04](https://github.com/Majidullask04)
- LinkedIn: [linkedin.com/in/majidulla-sk-1190a2286](https://www.linkedin.com/in/majidulla-sk-1190a2286)
