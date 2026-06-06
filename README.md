# Kishore N — Portfolio Website

A single-page, fully static website. **No server, no database, no setup.**
Just double-click `index.html` and it opens in your browser.

## Files
```
index.html   the page
style.css    the look (dark + gold cinematic theme)
data.js      ALL your content — edit this to update the site
script.js    builds the page from data.js (you don't need to touch this)
assets/      your images (photos, posters)
```

## How to run
Double-click **index.html**. That's it. Works offline too
(except the YouTube videos and the placeholder online images, which need internet).

## How to UPDATE content (no coding)
Open **data.js** in Notepad (Windows) or TextEdit (Mac), or any editor.
Everything is in plain lists. Edit the text between the quotes, then save.
Refresh the browser to see changes.

### Add a film
In the `films` list, copy a line and change the values:
```js
{ title: "MAAYON", genre: "Mythology", year: "2022", poster: "assets/maayon.jpg" },
```
Put the poster image in the `assets/` folder and point `poster` to it.

### Change the showreel / trailers
In the `trailers` list. `youtube_id` is the part after `v=` in a YouTube link.
Example: for `https://www.youtube.com/watch?v=yb-ZPxUV0t4` the id is `yb-ZPxUV0t4`.
The FIRST trailer is the one that loads in the big player.

### Edit testimonials, awards, media sections
Same idea — find the `testimonials`, `awards`, or `media` list in data.js and edit the lines.
- testimonials: `rating` is 1–5 stars.
- media `link`: use `"#"` for no link, or a YouTube link to show a play badge.

## Images
Drop your real photos into the `assets/` folder and reference them in data.js,
e.g. `"assets/ilaiyaraaja-1.jpg"`. Missing images show a film-clapper placeholder.

## Hosting (optional)
To put it online, upload all the files to GitHub Pages, Netlify, or any web host.
Everything works there exactly as it does locally.

## Contact form
The form opens the visitor's email app pre-filled to director.kishore.n@gmail.com.
No server needed.
