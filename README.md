<p align="center">
  <img alt="image" src="https://github.com/user-attachments/assets/4bc5a302-a722-418a-b0d7-34b7d928e6c9" />
</p>

## Welcome to Glixera Innovations' documentation repository!

The documentation site uses [Fumadocs](https://www.fumadocs.dev/), being powered by [NextJS](https://nextjs.org/). The official documentation lives at https://docs.glixera.eu. We use Bun package manager as it is one of the best package manager (fastest packages installation, compared to competitors like npm and pnpm)<br />

### Documentation Development Server
To start writing documentation, we RECOMMEND you start the development server, we recommend using Bun, however any other package manager can work.
If you did not install Bun in your system yet, please install it using the following steps below, or use the other package manager that you have installed.

**Windows:** `powershell -c "irm bun.sh/install.ps1|iex"`<br />
**Linux/MacOS:** `curl -fsSL https://bun.sh/install | bash`

First, clone the repository, by either downloading the source code and extracting it, or by running the command in terminal: `git clone https://github.com/Glixera-Innovations/documentation`<br />
After cloning the source code, run `bun install` or whatever your package manager's install command is, it is **CRUCIAL** as it won't work if the packages are not already installed<br /><br />

To run the development server for the documentation, run this command:
```bash
bun run dev
# Replace bun with your package manager if you don't use bun
```
Your changes automatically refresh the documentation site, but it won't refresh the sidebar, you have to refresh the page for the sidebar to update. The server will (by default) listen at http://localhost:3000/, however you can change that by supplying -p option.

## Explore

In the project, you can see:

- `lib/source.ts`: Code for content source adapter, [`loader()`](https://fumadocs.dev/docs/headless/source-api) provides the interface to access your content.
- `lib/layout.shared.tsx`: Shared options for layouts, optional but preferred to keep.

| Route                     | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `app/(home)`              | The route group for your landing page and other pages. |
| `app/docs`                | The documentation layout and pages.                    |
| `app/api/search/route.ts` | The Route Handler for search.                          |

### Fumadocs MDX

Collections are defined with the [Macro API](https://fumadocs.dev/docs/mdx/macro) in `lib/source.ts`.

Read the [Introduction](https://fumadocs.dev/docs/mdx) for further details.

## Learn More

To learn more about Next.js and Fumadocs, take a look at the following
resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js
  features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Fumadocs](https://fumadocs.dev) - learn about Fumadocs
