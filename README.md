# Moss Cat Website

The source code for [mosscat.co](https://mosscat.co), a static website built with Eleventy (11ty) and hosted on GitHub Pages.

## Overview

- Eleventy generates static HTML from Liquid and Markdown templates.
- GitHub Actions builds and deploys the website when changes are pushed or merged into `main`.
- GitHub Codespaces and VS Code provide a consistent development environment.
- The generated `_site/` directory should never be edited directly.

## Project Structure

```text
.
├── .devcontainer/
│   └── devcontainer.json       # Development container configuration
├── .github/workflows/
│   └── deploy.yml              # Automated deployment
├── .vscode/
│   ├── extensions.json         # Recommended editor extensions
│   └── settings.json           # Workspace settings
├── _data/
│   ├── navigation.json         # Shared navigation links
│   └── site.json               # Global site information
├── _includes/
│   ├── components/
│   │   └── mc-logo.liquid      # Reusable SVG logo
│   └── layouts/
│       └── base.liquid         # Shared page layout
├── assets/
│   ├── images/                 # Logos, artwork and photographs
│   ├── script.js               # Global JavaScript
│   └── styles.css              # Global stylesheet
├── .editorconfig               # Consistent editor formatting
├── .eleventyignore             # Files excluded from Eleventy processing
├── .gitignore                  # Files excluded from Git
├── .nvmrc                      # Node.js version
├── CNAME                       # Custom domain
├── eleventy.config.cjs         # Eleventy configuration
├── favicon.ico                 # Browser icon
├── index.liquid                # Homepage
├── package.json                # Dependencies and npm scripts
├── package-lock.json           # Locked dependency versions
├── README.md                   # Project documentation
└── robots.txt                  # Search engine crawling rules
```

Additional pages can be placed in a `pages/` directory when needed. Eleventy generates the published website in `_site/`.

## Development Setup

### GitHub Codespaces

1. Open the repository on GitHub and select the branch you want to work on.
2. Select **Code > Codespaces > Create codespace**.
3. Allow the development container to initialize and install dependencies.
4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the forwarded port 8080 using the Ports panel.

The development container configuration defines the Node.js environment, recommended extensions, dependency installation and preview port. Rebuild the container if its configuration changes.

### Local Development with VS Code

Clone the repository and open its root directory in VS Code. Install the recommended extensions when prompted.

If using NVM, run:

```bash
nvm install
nvm use
```

Otherwise, install the Node.js major version specified in `.nvmrc` manually. The intended version is Node.js 24 LTS.

Install dependencies and start the server:

```bash
npm ci
npm run dev
```

Open http://localhost:8080. Eleventy watches source files and rebuilds the website when changes are saved.

Alternatively, with Docker and the VS Code Dev Containers extension installed, use **Dev Containers: Reopen in Container** to use the same container configuration as Codespaces.

### Production Build

```bash
npm run build
```

The completed website is generated in `_site/`. Run this command before merging changes into `main` to check for build errors.

## Editing the Website

| File or directory | Purpose |
| --- | --- |
| `index.liquid` | Homepage content and sections |
| `_includes/layouts/base.liquid` | Shared header, footer, metadata and layout |
| `_includes/components/mc-logo.liquid` | Shared SVG logo markup |
| `_data/site.json` | Site name, domain, default description and contact details |
| `_data/navigation.json` | Links used by the header and footer |
| `assets/styles.css` | Global styling and responsive layouts |
| `assets/script.js` | Navigation behavior and other interactions |
| `assets/images/` | Published image assets |

Use the existing `mc-` CSS class naming convention. Keep shared styles and scripts in their existing files unless there is a practical reason to split them.

### Static Assets

Eleventy copies the `assets/` directory into the generated website. Use root-relative URLs when referencing assets:

```html
<link rel="stylesheet" href="/assets/styles.css">
<script src="/assets/script.js"></script>
<img src="/assets/images/logo.png" alt="Moss Cat home">
```

Keep published images appropriately sized and compressed. Store reusable Liquid markup in `_includes/`, not in the public assets directory.

### Shared Site Data

Update `_data/site.json` to change global information such as the site name, domain, default description, email address or Instagram URL.

Update `_data/navigation.json` to add, remove or reorder links in both navigation menus. Only link to pages that exist.

### Reusable Logo

The handwritten SVG logo is maintained in `_includes/components/mc-logo.liquid`. Render it with a CSS class appropriate to its location:

```liquid
{% render "components/mc-logo.liquid", logo_class: "mc-footer-logo" %}
```

## Creating New Pages

Create a Liquid or Markdown file, for example `pages/about.liquid`, with the following front matter:

```yaml
---
layout: layouts/base.liquid
title: "About"
permalink: /about/
---
```

Add the page content below the front matter. Eleventy generates `_site/about/index.html`, available at `/about/`.

The shared layout handles page titles and metadata. The homepage title is `Moss Cat`; other pages use the format `Page Title · Moss Cat`. Pages can define a `description` in their front matter to override the global default.

Preview the page locally before adding it to the shared navigation.

## Deployment

GitHub Actions automatically deploys the website to GitHub Pages when changes are pushed or merged into `main`. The workflow is defined in `.github/workflows/deploy.yml`.

1. Make changes on a development branch.
2. Preview the website and run `npm run build`.
3. Commit and push the changes to GitHub.
4. Create a pull request targeting `main`.
5. Review and merge when ready to publish.
6. Check the workflow under the repository's **Actions** tab.
7. Verify the published website at https://mosscat.co.

The workflow installs Node.js and dependencies, builds Eleventy, uploads `_site/` and deploys the generated website. It can also be triggered manually; select the intended branch carefully.

Before launch, check that all links and images work, test mobile layouts and review the `robots.txt` and robots meta tag settings. Search engine restrictions do not make a deployed website private.

If a deployment introduces a problem, revert the relevant changes on `main` to trigger a new deployment of the previous version.

## Maintenance

- Commit `package-lock.json` alongside dependency changes. Use `npm ci` for repeatable installations.
- Keep the Node.js major version consistent across `.nvmrc`, `package.json`, the development container and the deployment workflow. Configure GitHub Actions to read `.nvmrc` with `node-version-file`.
- Update the Node.js version when intentionally moving to a newer supported release, not for every patch release.
- Keep project-specific editor settings in `.vscode/` and formatting rules in `.editorconfig`.
- Keep `node_modules/` and `_site/` out of Git.
- Ensure README and other development-only files are excluded from the generated website.

## Contact and Documentation

For questions about contributing to the website, contact Richard.

- [Eleventy documentation](https://www.11ty.dev/docs/)
- [GitHub Codespaces documentation](https://docs.github.com/en/codespaces)
- [GitHub Pages documentation](https://docs.github.com/en/pages)
