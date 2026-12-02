# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploying to cPanel

Every push to `main` runs the "Build site for cPanel" GitHub Action, which builds the
site and commits the ready-to-serve files to the `cpanel` branch.

1. In cPanel open **Git Version Control** and create a repository that clones this
   GitHub repository (outside `public_html`, e.g. `repositories/liminal-land`).
2. In its **Manage** screen, check out the `cpanel` branch.
3. After each change: **Pull or Deploy** tab, **Update from Remote**, then **Deploy HEAD Commit**.
   The files are copied into `public_html`.

The site must be served from the root of a domain or subdomain.
