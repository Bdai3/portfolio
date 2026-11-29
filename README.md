# Personal Portfolio Starter

A simple multi-page portfolio built with HTML, CSS, and vanilla JavaScript. Designed for GitHub Pages; no build tools or dependencies required.

## First edits

1. Replace `YOUR NAME`, `[Your Name]`, role text, and placeholder descriptions in `index.html`.
2. Update social links and email in `contact.html`.
3. Replace the example project cards in `projects.html`.
4. Customize colors near the top of `css/style.css` under `:root`.
5. Upload your resume to `assets/resume/resume.pdf`.
6. Replace placeholder images and media with your own files.

## Add a project

1. Create a folder such as `projects/my-new-project/`.
2. Copy `projects/project-template/index.html` into that folder.
3. Edit the title, overview, role, tools, process, and media paths.
4. Create `assets/images/projects/my-new-project/` and upload a `cover.jpg` plus any screenshots.
5. Copy a project card in `projects.html`, update its image path and link to `projects/my-new-project/index.html`.
6. Optionally add a featured card to `index.html`.

## Add media to a project page

- Image: upload to `assets/images/projects/my-new-project/`; use an `<img src="../../assets/images/projects/my-new-project/filename.jpg">`.
- GIF: upload to `assets/gifs/`; use an `<img src="../../assets/gifs/filename.gif">`. GIFs are displayed with an image element.
- MP4: upload to `assets/videos/`; use a `<video controls><source src="../../assets/videos/filename.mp4" type="video/mp4"></video>`.
- YouTube: use the embed iframe example commented out in the project template and replace `VIDEO_ID`.

Use lowercase file names without spaces. File and folder names are case-sensitive on GitHub Pages.

## Publish with GitHub Pages

1. Create a GitHub repository. For a project site, the repository can be named `portfolio`.
2. Upload all files and folders so `index.html` is in the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the deployment to finish. Your site will be available at `https://YOUR-USERNAME.github.io/portfolio/`.

If using a repository named `YOUR-USERNAME.github.io`, the site URL is instead `https://YOUR-USERNAME.github.io/`.

## Important

GitHub Pages is static hosting. A `mailto:` link opens the visitor's email application; it is not a server-powered contact form. Do not put passwords, API keys, or private information in this public repository.
