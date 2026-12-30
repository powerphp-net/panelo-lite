# Panelo Lite

A free admin dashboard template built with **Tailwind CSS v4**. Twelve HTML pages, light and dark mode, responsive sidebar layout. No build step is needed to use it: open `index.html` in a browser.

**[Live demo](https://powerphp-net.github.io/panelo-lite/)**

![Panelo Lite dashboard in dark mode](screenshot.jpg)

Panelo Lite is the free edition of [Panelo](https://powerphp.net/products/panelo-tailwindcss-complete-admin-dashboard-template), a Tailwind CSS admin dashboard template by [PowerPHP](https://powerphp.net).

## Pages

| Page | File |
|---|---|
| Dashboard | `index.html` |
| Orders | `orders.html` |
| Wallet | `wallet.html` |
| Downloads | `downloads.html` |
| Favorites | `favorites.html` |
| Messages | `messages.html` |
| Notifications | `notifications.html` |
| Support tickets | `tickets.html` |
| Profile | `profile.html` |
| Settings | `settings.html` |
| Sign in | `auth.html` |
| 404 | `error-404.html` |

## Use it

1. Download or clone this repository.
2. Open `index.html` in a browser.

The compiled stylesheet is included at `assets/css/main.css`, so the pages work as they are.

## Change the styles

The Tailwind source files are in `assets/css/tailwind/`. To rebuild the stylesheet after changing them or the HTML:

```bash
npm install
npm run dev     # rebuilds on every change
npm run build   # one minified build
```

Requires Node.js 20 or newer.

## What is inside

- Tailwind CSS v4, with colours and spacing defined in `assets/css/tailwind/theme.css`
- jQuery for the sidebar, dropdowns, tabs and the dark mode switch (`assets/js/main.js`)
- Toastify for notifications
- Plus Jakarta Sans, included in `assets/fonts/`, and Clash Display, loaded from Fontshare

## Lite and full version

| | Panelo Lite | Panelo |
|---|---|---|
| HTML pages | 12 | 142+ |
| Navigation layouts | 1 | 3 |
| Light and dark mode | Yes | Yes |
| E-commerce, CRM, projects, kanban, calendar, chat, invoices | No | Yes |
| Price | Free | [See the product page](https://powerphp.net/products/panelo-tailwindcss-complete-admin-dashboard-template) |

## Licence

The code is released under the [MIT licence](LICENSE). You can use it in personal and commercial projects.

The fonts keep their own licences. Plus Jakarta Sans is under the SIL Open Font License. Clash Display is not included in this repository: the pages load it from Fontshare under its free font licence.
