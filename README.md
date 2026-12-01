# Happy Birthday Kritika 🎂

A responsive PHP birthday-surprise website with a welcome screen, animated card reveals, birthday finale, looping music, photos, wishes, and a playful friend-request popup.

There is **no database, framework, npm install, or build step**. Upload the files to PHP hosting and it runs.

## What the visitor experiences

1. A welcome popup appears with **Happy Birthday, Kritika!**
2. On **Tap to begin**, the landing screen opens and the birthday background video starts with sound.
3. The visitor opens the two memory cards.
4. The birthday surprise card unlocks only while **both** memory cards are open.
5. The finale opens with cake, music, balloons, polaroid photos, confetti, fireworks, and wishes.
6. Closing the wishes opens the friend-request popup.

## Requirements

- PHP 7.4+ (PHP 8.x recommended)
- A normal web server / PHP hosting such as Hostinger
- Modern Chrome, Edge, Safari, or Firefox

The website uses only plain PHP, CSS, JavaScript, image, audio, and video files.

## Run locally

### Complete beginner setup: download to first local run

Follow these steps if you are starting on a new Windows computer.

### 1. Install the required software

Install any one PHP environment. **XAMPP is the easiest option for this project.**

1. Download and install XAMPP from Apache Friends.
2. During installation, keep **Apache** and **PHP** selected.
3. Open the **XAMPP Control Panel** after installation.
4. Click **Start** next to Apache.
5. Confirm Apache turns green and reports a running status.

If Apache cannot start, another app may already be using port 80. Close the conflicting local server or change Apache's port in XAMPP, then use the matching port in the URL (for example `http://localhost:8080/`).

### 2. Download the website files

Choose one method:

**GitHub ZIP**

1. Open the GitHub repository.
2. Click **Code → Download ZIP**.
3. Extract the ZIP.

**Git clone**

```powershell
git clone https://github.com/ManuGits99/birthday-surprise.git
```

### 3. Put the project into XAMPP

1. Open your XAMPP installation folder, normally `C:\xampp\htdocs\`.
2. Copy the complete project folder there.
3. Its final path should look like:

   ```text
   C:\xampp\htdocs\Happy-Birthday\index.php
   ```

4. Do not move only `index.php`; copy the entire project so `assets/` and `includes/` stay beside it.

### 4. Start the website

With Apache running, open:

```text
http://localhost/Happy-Birthday/
```

You should see the birthday welcome popup. Tap/click **Tap to begin**, then test Yes/No, both memory cards, the birthday finale, photos, wishes, and friend request.

### 5. Stop the local website

When finished, go back to XAMPP Control Panel and click **Stop** next to Apache.

### PHP built-in server

From this project folder, run:

```powershell
php -S localhost:8000
```

Then open:

```text
http://localhost:8000/
```

### XAMPP

Use the complete beginner setup above. The short version is: put the project inside `xampp/htdocs/`, start Apache, then open `http://localhost/Happy-Birthday/`.

## Important folders

```text
assets/
  audio/       Birthday song and click sound
  css/         Landing and surprise-page styling
  fonts/       Local custom fonts
  images/      Cake, GIFs, placeholders, and public visuals
  js/          Landing, card, and audio interactions
  videos/      Landscape and portrait birthday background videos
includes/
  config.php           Main editable birthday content
  private-photos.php   Local-only photo override (not committed)
  private-config.php   Local-only Telegram credentials (not committed)
index.php              Landing page
surprise.php           Cards, finale, wishes, friend request
```

## Personalize the website

### Name, messages, wishes, audio, and photo captions

Edit [`includes/config.php`](includes/config.php).

The `$birthday` array controls:

- `name` — birthday person's name
- `audio_url` — finale birthday music file
- `wishes` — Health, Wealth, and Happiness card headings, icons, and messages
- `balloons` — memory and finale photo data, captions, and notes

### Add private personal photos safely

Personal photos are intentionally excluded from Git by `.gitignore`.

1. Create `assets/images/kritika-images/` locally.
2. Put the photos in that folder.
3. Create `includes/private-photos.php` locally.
4. Override the relevant `$birthday['balloons']` items there.

Example:

```php
<?php

$birthday['balloons'][0] = [
    'image' => 'assets/images/kritika-images/photo-1.jpg',
    'width' => 1080,
    'height' => 1350,
    'alt' => 'A birthday memory',
    'title' => 'Our favourite memory',
    'note' => 'Write your personal message here.',
];
```

`private-photos.php` stays off GitHub, but you must upload it and the matching images to Hostinger if you want them on the live website.

### Landing-page text and welcome popup

Edit [`index.php`](index.php):

- Welcome popup text: `Happy Birthday, Kritika!`
- Welcome button: `Tap to begin`
- Landing heading: `Hey! Kritika`
- Landing message and Yes / No labels

### Change the landing heading font

Open [`assets/css/entry.css`](assets/css/entry.css) and change this variable near the top:

```css
--entry-title-font: 'Lucy Said Ok', cursive;
```

Available local fonts are in `assets/fonts/`. For example:

```css
--entry-title-font: 'Hugh is Life', cursive;
```

### Replace background videos

Keep these names, or update the paths in `index.php`:

- Desktop / landscape: `assets/videos/happy-birthday-kritika.mp4`
- Mobile / portrait: `assets/videos/happy-birthday-kritika-portrait.mp4`

Use MP4 with H.264 video for broad browser support. The portrait source is selected automatically on phone-shaped screens.

### Replace audio

- Finale looping song: `assets/audio/happy-birthday.mp3`
- Yes-button sound: `assets/audio/yay-click.mp3`

The finale song loops until the finale is closed. Browsers require a user gesture before sound can begin; the welcome screen's **Tap to begin** provides that gesture.

## Deploy to Hostinger

### Before uploading

1. Test the complete flow locally first.
2. Keep a backup of the existing `public_html` files if the domain already has another website.
3. Ensure the domain is connected to the Hostinger hosting plan.
4. If you use personal photos or Telegram notifications, prepare `includes/private-photos.php`, `includes/private-config.php`, and the matching private photos before deployment. These files are deliberately absent from GitHub.

### First-time live installation

1. Open **Hostinger hPanel → Files → File Manager**.
2. Open `public_html` (or the document root assigned to this domain).
3. If this domain is new, `public_html` may contain Hostinger's default files. Delete only those default files after confirming the folder belongs to this birthday website's domain.
4. Upload the **contents inside this project folder** into `public_html` while preserving the folder structure. Do not upload a second nested `Happy-Birthday` folder unless you intentionally want the site at `your-domain.com/Happy-Birthday/`.
5. Make sure `index.php` is directly inside `public_html`.
6. Confirm these folders exist online:

   ```text
   assets/audio/
   assets/css/
   assets/fonts/
   assets/images/
   assets/js/
   assets/videos/
   includes/
   ```

7. If using private photos, upload `includes/private-photos.php` and the private image folder manually; they are not in GitHub.
8. If using Telegram notifications, upload `includes/private-config.php` manually and keep it private.
9. Visit the domain and perform a hard refresh:

   - Windows: `Ctrl + F5`
   - macOS: `Cmd + Shift + R`

10. Complete this live checklist:

    - Welcome popup opens.
    - Tap to begin starts the landing flow.
    - Portrait video is used on a phone-sized screen.
    - Both memory cards must be open before the birthday card unlocks.
    - Birthday finale music starts after reveal.
    - Wishes and friend-request popup work.

### When only some files changed

Upload only the changed files while keeping their original paths. For example, when changing the mobile video, upload:

```text
index.php
assets/videos/happy-birthday-kritika-portrait.mp4
```

When a CSS/JavaScript change looks old on the live site, hard refresh first. CSS and JavaScript use a file-version query automatically, but browser/CDN caching can still take a moment.

## Telegram notification (optional)

`friend-accept.php` can send a Telegram message when the visitor accepts the friend request.

Create `includes/private-config.php` on the server (do not commit it):

```php
<?php

return [
    'telegram_bot_token' => 'YOUR_BOT_TOKEN',
    'telegram_chat_id' => 'YOUR_CHAT_ID',
];
```

If this file is missing, the birthday website still works; only the private notification is skipped.

## Mobile testing without an iPhone

In Chrome or Edge:

1. Open DevTools with `F12`.
2. Press `Ctrl + Shift + M` to toggle Device Toolbar.
3. Test at least these portrait sizes:
   - `375 × 667` (iPhone SE)
   - `390 × 844` (iPhone 14)
   - `393 × 852` (iPhone 14 Pro / iPhone 15)
4. Test the Yes/No buttons, both memory cards, birthday finale, and wishes.

This emulates layout and touch dimensions. A real iPhone/Safari check is still best for final audio/video verification.

## Troubleshooting

| Problem | Check |
| --- | --- |
| Video does not show | Verify both MP4 files are inside `assets/videos/` and that `index.php` was uploaded. |
| No sound on first load | Mobile/desktop browsers block unprompted sound. Use the welcome screen's **Tap to begin**. |
| Birthday card stays locked | Both memory cards must remain revealed at the same time. |
| Live site shows old design | Hard refresh, then check that CSS/JS went into the correct `assets/` folders. |
| Private photos do not load | Upload both the images and `includes/private-photos.php`; keep all image paths correct. |
| Telegram message fails | Check `includes/private-config.php`, Bot Token, Chat ID, and PHP cURL/HTTPS support. |

## Privacy and repository safety

- Never commit or publicly upload a real person's private photos without permission.
- Keep `assets/images/kritika-images/` and `includes/private-photos.php` private; both are already ignored by Git.
- Keep Telegram credentials only in `includes/private-config.php`; it is ignored by Git.
- `robots.txt` and the page meta tags currently discourage search-engine indexing, which is appropriate for a personal surprise website.

## Git workflow

```powershell
git status
git add .
git commit -m "Describe your change"
git push
```

Before pushing, check `git status` and make sure no private photos or credentials are listed.
