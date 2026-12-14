# Focus Fox

## Deploy to Render

1. Commit and push the deployment files to the branch you want to deploy.
2. In the Render dashboard, choose **New → Blueprint** and connect this repository.
3. Select that branch, review the `focus-fox-web-ui` static site, and choose **Deploy Blueprint**. When the build finishes, open the site's Render URL.

The [Render Blueprint](render.yaml) runs `npm ci --include=dev && npm run build` from the repository root using Node.js 24.x. This installs the locked dependencies, including TypeScript and Vite, and publishes the generated `dist/` directory.
