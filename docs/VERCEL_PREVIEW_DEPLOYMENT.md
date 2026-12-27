# Vercel Preview Deployment

The curated research snapshot is a non-production, source-traceable research Preview. Never deploy it with `vercel --prod`.

## Vercel CLI

1. Configure `BUILD_PROFILE=preview` for the Vercel **Preview** environment.
2. Confirm the repository uses `npm run build:vercel` (declared in `vercel.json`).
3. From the repository root, run `vercel deploy --target preview --build-env BUILD_PROFILE=preview`.
4. Open the returned Preview URL and confirm the persistent AI-assisted preview banner.

The build requires Vercel to provide `VERCEL_ENV=preview`; missing or mismatched environment values fail closed.
New Vercel projects may enable Deployment Protection by default. Before describing a Preview URL as publicly accessible, confirm Project Settings → Deployment Protection does not require Vercel Authentication for this project; otherwise describe it as a private Preview.

## Git-connected project

1. Import the GitHub repository into Vercel.
2. In Project Settings → Environment Variables, set `BUILD_PROFILE=preview` for **Preview** only.
3. Keep Production configured with `BUILD_PROFILE=production`.
4. Use `npm run build:vercel` as the Build Command.
5. Create a branch or pull request. Vercel will create a Preview deployment with `VERCEL_ENV=preview`.

Production remains subject to the formal human publication workflow. AI-assisted preview approval is never treated as publication approval.

## Stable public link

Use <https://ai-policy-atlas-preview.vercel.app/> for public review. After a verified Preview build, update this alias to the new Preview deployment in the same team. Check that the alias works without login and that the response carries `X-Robots-Tag: noindex`. Keep other builds protected.

The separate `ai-policy-atlas-ax2183-5057` redirect project serves [the redirect rules](../ops/preview-redirect/vercel.json) and a static fallback link. Its [public entry point](https://ai-policy-atlas-ax2183-5057.vercel.app/) forwards to the preview. The former team-generated hostname remains unavailable. Deploy only that directory to this project. Its temporary redirect preserves paths and query strings. Never upload the application or its research corpus to the redirect project. Check both the dashboard and a deep link after changing an alias.
