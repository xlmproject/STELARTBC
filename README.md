# TBC Token — Cloudflare Pages package

This is a static website package for the TBC Stellar asset.

## Included files

- `index.html` — responsive token landing page
- `styles.css` — layout, responsive styling and animated visual effects
- `script.js` — animated starfield and copy-issuer interaction
- `assets/tbc-logo.png` — generated TBC logo used by the website and metadata
- `stellar.toml` — SEP-1 metadata file (convenience copy at the project root)
- `.well-known/stellar.toml` — discovery location recommended by SEP-1
- `_headers` — CORS and response headers for the metadata file

## Deploy to Cloudflare Pages

1. Sign in to Cloudflare and open **Workers & Pages → Create application → Pages**.
2. Create or select the project named `stellartbc`.
3. Choose **Direct Upload** and upload this ZIP (or unzip it and upload the project folder).
4. Deploy. The expected project URL is `https://stellartbc.pages.dev/` if that project name is available.
5. After deployment, check these URLs:
   - `https://stellartbc.pages.dev/`
   - `https://stellartbc.pages.dev/.well-known/stellar.toml`
   - `https://stellartbc.pages.dev/assets/tbc-logo.png`

Cloudflare's dashboard may require a ZIP or folder upload depending on the deployment flow and project setup. For Git-integrated projects, use the repository deployment workflow instead of dashboard drag-and-drop.

## Stellar issuer setup

The metadata file is hosted on this domain, but publishing it does not by itself link the issuer account to the domain. The issuer account's on-chain `home_domain` should be set to `stellartbc.pages.dev` using a properly authorized Stellar transaction. Confirm the issuer address and account settings in a Stellar explorer before making that change.

The issuer's authorization, revocability, freeze and clawback capabilities are determined by on-chain account flags and configuration. This package does not inspect or change those settings. Do not describe TBC as irrevocably owned or fully free from issuer controls unless the relevant on-chain settings have been verified.

## Hosting and trading notes

The website's trade links open `https://stellarterm.com`. This is a link to the platform, not a guarantee that TBC is listed, that a TBC market pair exists, or that liquidity is available.

Cloudflare Pages can host the static site, but no hosting provider can guarantee that a website will remain online forever. Continued availability depends on the Cloudflare account, service terms, domain configuration and ongoing maintenance.

## Metadata notes

The token description intentionally does not state a fixed supply, unlimited supply, reserve backing, redemption right, or exchange listing because those details were not supplied or independently verified. Add the applicable SEP-1 fields only after confirming the facts on-chain or through official project documentation.
