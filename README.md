# Seorim Motors

A mobile-first Next.js and React demo for a fictional car dealership. Browse showrooms, open example locations in Naver Map, and try a test-drive or sales consultation request.

## Run locally

Use Node.js 22.x and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To test the production build, run `npm run build` and then `npm start`.

## Try the demo

1. Open a showroom map link. Each fictional showroom links to a nearby real station for orientation.
2. Choose a request type and showroom. Enter sample details, such as 홍길동 and 010-0000-0000, and confirm the demo notice. The receipt shows the chosen showroom and request type.
3. Open the sample blog and Instagram stories from the showroom news section.

Form submissions stay in page memory. There is no database, email delivery, or live social feed. No API keys or environment variables are required.

## Deploy on Vercel

Import this repository, select the Next.js framework preset, keep the root directory at `./`, and use Node.js 22.x with the default install, build, and output settings. Pushes to `main` trigger production deployments after Git integration is enabled.

## Assets

The vehicle image is an original AI-generated proposal asset. Pretendard is bundled under the [SIL Open Font License](public/fonts/OFL.txt).
