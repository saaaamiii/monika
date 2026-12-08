# Putting the invitation online with its guest wall

Netlify's drag-and-drop can't run the guest wall, RSVP or wishes, so the site
is connected once to GitHub. After that, every update is "put the new files on
GitHub" and Netlify publishes it by itself. The address stays the same.

This folder holds more than 100 files, which is more than GitHub's web page
takes in one upload, so use the free **GitHub Desktop** app.

## 1. Put this folder on GitHub (once)
1. Install GitHub Desktop (desktop.github.com) and sign in with your GitHub account.
2. **File → Add Local Repository…**, choose this folder. It offers to
   **create a repository** here: click that link, then **Create Repository**.
3. Click **Publish repository** (top bar). Keep **Keep this code private**
   ticked. Click **Publish Repository**.

## 2. Make the Netlify site from it (once)
1. app.netlify.com → **Add new site** → **Import an existing project** → **GitHub**.
   Allow access, and pick the repository.
2. Leave the build command empty; the publish directory reads `site` (from
   netlify.toml). Click **Deploy**.
3. **Site configuration → Change site name**: the name the export was made
   for (e.g. `alan-nariyanne`, giving https://alan-nariyanne.netlify.app).
   If that name is taken, choose another and re-export with the new `--url`,
   so link previews in Messenger and WhatsApp show the crest.

No key or password is needed: `/manage/` is kept private by not sharing its
address (the couples' choice).

## Using it
- Guests: RSVP and wishes appear by themselves once the site is running.
- The couple: open `/manage/` on the site (e.g. https://alan-nariyanne.netlify.app/manage/)
  for the guest list, personal links, replies and wishes.

## Updating later
Replace the files in this folder with the new export, then in GitHub Desktop
write a short summary, **Commit to main**, and **Push origin**. Netlify
republishes within a minute. Guests' replies and wishes are kept: they live in
Netlify, not in these files.
