# Photo & Review Requests for Alex

Real photos and reviews are what make the junk removal and town pages trustworthy to customers and to Google. AI images can't be used for "before & after" or job proof.

## How to take them

- Phone camera, **landscape**, daylight if possible.
- Shoot **before** and **after** from the **same spot**, same angle.
- No faces without permission, no house numbers or license plates.
- Text or AirDrop them to Mike with: **town**, **what was hauled**, and **trailer size** if a dumpster was used.

## Junk removal: before & after (top priority)

| # | Job type | Page it goes on | Shots |
|---|---|---|---|
| 1 | Garage cleanout | Junk Removal, Garage Cleanouts | Garage full → swept and empty |
| 2 | Furniture / couch pickup | Junk Removal, Furniture Removal | Couch in room → empty room |
| 3 | Estate or whole-house cleanout | Junk Removal, Hoarding & Estate | One room before → after |
| 4 | Appliance removal | Appliance Removal | Old fridge in place → empty spot |
| 5 | Yard debris / shed | Yard Waste Removal | Pile in yard → cleared yard |
| 6 | New Port Richey job (any) | Junk Removal New Port Richey | Before → after |
| 7 | Port Richey job (any) | Junk Removal Port Richey | Before → after |
| 8 | Palm Harbor job (any) | Junk Removal Palm Harbor | Before → after |

Also useful: one photo of the **loaded trailer** for each job, and one of the **crew carrying something out** (with permission).

## Town pages: one real job photo each

Highest priority first, based on Search Console demand: Tarpon Springs, Port Richey, East Lake, Spring Hill, Clearwater, Largo, Zephyrhills, Brooksville, St. Petersburg, Lutz.

Ideal shot: a Lupo trailer in a customer's driveway with the street or house visible (no house number).

## Reviews that mention junk removal

There are **no junk removal reviews** on the site yet; all six are dumpster rentals. After every junk job, send the customer the Google review link and ask them to mention **the town** and **what we hauled**, for example: "Lupo cleared out my dad's garage in Port Richey."

When one comes in, add it to `reviews` in `lib/site-config.js` with `service: "junk"`. Junk pages show tagged reviews first, automatically.

```js
{ name: "Maria T.", date: "2027-01-12", service: "junk", text: "…" },
```

## Adding before & after photos to a page (dev)

1. Save as WebP in `public/images/services/<service>/`, named like `garage-cleanout-before-new-port-richey-fl.webp` and `…-after-….webp`.
2. Add to the page's content file in `content/services/<page>.js`:

```js
beforeAfter: [
  {
    before: "/images/services/junk-removal/garage-cleanout-before-new-port-richey-fl.webp",
    after: "/images/services/junk-removal/garage-cleanout-after-new-port-richey-fl.webp",
    beforeAlt: "Two-car garage packed with boxes and old furniture before junk removal in New Port Richey, FL",
    afterAlt: "Same garage swept and empty after Lupo's junk removal crew hauled everything away",
    caption: "Garage cleanout in New Port Richey: one visit, one trailer load.",
  },
],
```

The "Before & After" section appears on the page as soon as `beforeAfter` has at least one entry.
