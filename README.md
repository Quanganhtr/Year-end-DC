# Year-End Letters

Each member writes a letter to themselves and one to an assigned teammate. The admin dashboard at `/admin` shows submissions and opens the slideshow.

## Getting started

Run these setup commands only on a fresh clone.

```bash
npm ci
cp data/members.example.json data/members.json
```

Replace the example names and PINs with your own. Each `writesTo` value must match another member’s `id`. Keep PINs as strings so leading zeroes are preserved.

Create `.env.local` with a private `ADMIN_PIN` and a long random `SESSION_SECRET`. Run `npm run dev` and open [localhost](http://localhost:3000).

Member assignments, credentials and saved letters stay out of Git. The current storage writes to `data/letters.json` on the server and requires a writable, persistent filesystem.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
