# Thrive Together – responsive community website (505IT)

Plain HTML, CSS and JavaScript. No build step, no installs. Open `index.html` in a browser.

## Pages
index, find-support, events, **booking** (new), learn, get-involved, contact.

## Responsive layouts (from the Figma frames)
- Desktop: 1024px and up (1440 design, 1152px content)
- Tablet: up to 1023px (834 design)
- Phone: up to 640px (390 design). The menu button replaces the nav at 820px and below.

## Booking page
- Reached from Events "Sign up" and Find support "View details" (`booking.html?item=<id>`), or directly.
- Choose an event or service, pick a date/time, number of places, details, access needs, consent.
- Confirmation with reference number, "Add to calendar" (.ics) and cancel list.
- Dates are generated from today's date. Reservations are stored in this browser (localStorage); no confirmation email is sent.

## Files
css/styles.css, js/main.js (menu, filters, forms), js/booking.js, images/.

## Motion
Buttons and cards lift on hover, card photos zoom slightly, arrows slide, the phone menu drops down, form errors and the booking confirmation ease in, and sections fade up as you scroll. All of it is turned off automatically for visitors who have "reduce motion" set on their device.

## Contact details (fictional, reserved ranges)
Thrive Together, 24 Elm Gardens, Coventry CV1 9ZZ · hello@thrivetogether.example (.example addresses can never be real) · 0121 496 0123 (a number reserved by Ofcom for TV and drama use) · Mon to Fri 9am to 6pm, Sat 10am to 2pm.
Search for "24 Elm Gardens" or "hello@thrivetogether.example" in the files to change them. The helplines (Samaritans 116 123, Shout 85258, 999) are the real numbers, so leave those as they are.

## Community Marketplace (marketplace.html)
A Facebook Marketplace-style page for giving, swapping or selling items locally (our own design, no Facebook branding).
Search, category list, price filter, sort, "saved" hearts, item pop-up with a message form, and a "Give or sell an item" form.
All listings, people and messages are fictional example content. Saved items and items you post are kept in this browser (localStorage). No payments are taken.
Listing data is in `js/marketplace.js` (the SAMPLE array). Listing photos are bundled in `images/market/`. Seller uploads take priority. Listings without a working upload show a labelled example photo on the marketplace, its item details, the public shop and the seller dashboard.

### Marketplace photo credits

The photos were resized for the site. Some were cropped for the cards.

| File | Source |
| --- | --- |
| `dining-chair.jpg` | [Pexels](https://www.pexels.com/photo/rustic-wooden-chair-against-textured-wall-35414825/) |
| `kettle-and-mugs.jpg` | [Pexels](https://www.pexels.com/photo/cups-waiting-for-boiling-water-from-an-electric-kettle-6000679/) |
| `winter-coat.jpg` | [Pexels](https://www.pexels.com/photo/jacket-on-hanger-16341730/) |
| `paperback-books.jpg` | [Pexels](https://www.pexels.com/photo/giveaway-books-on-a-carton-box-6526078/) |
| `spider-plant.jpg` | [Pexels](https://www.pexels.com/photo/spider-plant-in-a-pot-13872423/) |
| `bicycle.jpg` | [Pexels](https://www.pexels.com/photo/a-mountain-bike-parked-near-bushes-14471404/) |
| `building-blocks.jpg` | [Pexels](https://www.pexels.com/photo/colorful-wooden-toys-in-a-box-6692949/) |
| `yoga-mat.jpg` | [Pexels](https://www.pexels.com/photo/a-rolled-yoga-mat-6193815/) |
| `bedside-table.jpg` | [Pexels](https://www.pexels.com/photo/white-table-lamp-on-top-of-nightstand-2082092/) |
| `knitting-wool.jpg` | [Pexels](https://www.pexels.com/photo/photo-of-a-basket-with-knitting-needles-and-white-yarn-5788489/) |
| `frying-pans.jpg` | [Pexels](https://www.pexels.com/photo/assorted-frying-pans-hanging-on-pot-rack-2868977/) |
| `scooter.jpg` | [Emily took this photo of her scooter by abbamouse](https://commons.wikimedia.org/wiki/File:Razor_new_a_3619196774_823ec7c717_z.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `coffee-table.jpg` | [Pexels](https://www.pexels.com/photo/design-table-in-living-room-18288707/) |
| `balance-bike.jpg` | [Balance bike by Keiichirou Shikano](https://commons.wikimedia.org/wiki/File:Balance_bike.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `ceramic-pots.jpg` | [Pexels](https://www.pexels.com/photo/stack-of-ceramic-pots-5780836/) |
| `wool-blanket.jpg` | [Pexels](https://www.pexels.com/photo/close-up-photo-of-a-person-holding-a-plaid-blanket-8980770/) |
| `donation-box.jpg` | [Pexels](https://www.pexels.com/photo/cardboard-box-and-brown-paper-bag-on-wooden-table-11286081/) |

The Pexels photos are used under the [Pexels License](https://www.pexels.com/license/).

## Seller centre (marketplace admin)
- Account bar on every page: Sign in / Register to sell (becomes "My seller centre / Sign out" when signed in).
- `seller-register.html`: 3-part form (about you, password with strength meter, shop colour and interests).
- `seller-login.html`: sign in, or the reviewer account. The reviewer box only appears at `seller-login.html?reviewer`; it opens Helen's Home Finds (helen.marsh@thrivetogether.example / Helen2026!) with listings, offers and buyer messages already in place. Normal registrations start with an empty shop. 5 wrong tries lock sign-in for 30 seconds.
- `seller-dashboard.html`: Overview (stats, 7-day views chart, to-do list), Listings (search, filter, sort; add/edit with up to 4 photos, price/offers/quantity/featured/status; duplicate, mark sold, hide, relist, delete), Messages (conversations, accept or decline offers, quick replies, mark sold), My shop (name, tagline, about, colour, banner, logo, card size, collection, payment, hours, defaults, live preview), Settings (editable quick replies, auto-reply, notifications, change password, download data, delete account).
- `seller-shop.html?s=<id>`: the public shop page using the seller's chosen look. Marketplace listings link to it; buyers can message and make offers.
- Front end only: data lives in this browser's localStorage. No server, so it cannot work across devices or users.

## Seller listing tools (added)
Quick price change on every listing (with "Reduced" badge and struck-through old price on the marketplace), select several listings and set or reduce prices by %, mark sold, hide, make live or delete in bulk, delete with Undo, Renew, Duplicate, Feature, and Download as CSV.

## SEO
- Every page has a unique title and description, canonical URL, Open Graph and Twitter tags, and `lang="en-GB"`.
- Structured data (JSON-LD): Organization and WebSite (home), BreadcrumbList (inner pages), ItemList (events), FAQPage (contact), and Product/Offer ItemList (marketplace sample items).
- The marketplace grid is also written into the HTML so search engines can read it without running JavaScript.
- `sitemap.xml` and `robots.txt` are generated. Seller sign in, register, dashboard and shop pages are `noindex` (private or built in the browser). `404.html` is included.
- BEFORE PUBLISHING: change `SITE` at the top of `gen/build.js` to your real domain, run `node gen/build.js`, and check the sitemap URLs. Replace the example address, phone number and listings with real ones.
- Check with: `node gen/seo-check.js`.
