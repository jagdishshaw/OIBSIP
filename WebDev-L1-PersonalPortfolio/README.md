# Jagdish Shaw portfolio

Static, dependency-free portfolio site. All content and assets use relative paths so the folder can be deployed directly to GitHub Pages or Vercel.

## Run locally

From this folder, run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

On Windows, you can also double-click `start-local.bat` to start the server and open the site. Keep the terminal window open while viewing it.

## Update your details

- Edit `data.js` for the role phrases, education, skill groups, and GitHub fallback repositories.
- Edit `certificates.js` to add verified certificates. Each item can include `title`, `issuer`, `date`, and `url`.
- Replace `assets/jagdish_shaw_resume.pdf` to update the downloadable resume.
- Replace the image URL in `index.html` (`#profile-photo`) with another portrait; if it fails to load, the JS initials fallback appears.
- Change the two-letter JS mark in `index.html` and `assets/js-mark.svg` if you want a different personal logo.

## GitHub projects

The project section reads public repositories from GitHub's unauthenticated API at runtime. If the API is unavailable, a small curated list from `data.js` appears with links to the source repositories. Project cards do not claim a live demo unless GitHub provides a homepage URL.

## Deploy to GitHub Pages

The included GitHub Actions workflow publishes the site whenever you push to `main`. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**. After the first successful workflow run, the site will be available at `https://<your-github-username>.github.io/<repository-name>/` (or `https://<your-github-username>.github.io/` when the repository is named `<your-github-username>.github.io`).

## Deploy to Vercel

Import this folder/repository into Vercel as a static site. There is no build command; leave the output directory as the project root. Alternatively, drag the project folder into Vercel's deployment flow.
