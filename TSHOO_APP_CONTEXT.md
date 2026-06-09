# TShoo App Context

## Product Identity
- App name: `TShoo`.
- Do not rename the product to `Ashoo`, `TSshoo`, or other variants.
- UI language: Russian.
- The app is a catalog/listing interface with profile cards, profile pages, filters, favorites, contact reveal, and map discovery.

## Visual Direction
- Core palette: dark purple, near-black, white, and controlled pink/blue accents.
- Base background: dark/near-black with purple undertone, for example `#100b1f`, `#0f0d16`, `#151022`.
- Text: mostly white, secondary text muted gray/white.
- Primary accent: pink/purple, for example `#ff5f98`, `#9b5cff`.
- Secondary action accent: blue for contact buttons, for example `#4a8bf5`.
- Avoid beige, brown, orange, generic plain black-only themes, and one-color purple-only gradients.
- Do not make a marketing landing page. The first screen is the usable catalog.

## Catalog Page
- Header:
  - Brand `TShoo`.
  - Search field.
  - `Интим-карта` button/link to `/map`.
  - `Войти` button.
  - `Добавить анкету` button.
- Login:
  - Login is Telegram-only for now.
  - The login UI must not show phone/email/password fields.
  - Clicking `Войти через Telegram` activates demo login immediately.
- Creating a profile is allowed only after login.
  - If a logged-out user clicks `Добавить анкету`, open login and show a clear message.
  - After successful demo login, the user can open the add-profile form.
- Under the header there is a horizontal filter row.
- Above the catalog grid there is a horizontal roulette/marquee strip of profile/ad cards.
  - It should auto-scroll horizontally.
  - It should not replace the catalog grid.
- Profile cards:
  - Cards are elongated like the Ashoo example.
  - Card background should match the page background, not a separate heavy card container.
  - Image is tall and dominant.
  - Info is compact: name, verification, city/district, address snippet, age/height/bust, prices, tags.
  - Button text: `Показать контакты`.

## Mobile
- Bottom navigation is fixed at the bottom.
- Mobile nav items:
  - `Главная`
  - `Избранное`
  - `Интим-карта`
  - `Профиль`
- Do not include `Каталог` in mobile bottom navigation.
- Catalog remains the first usable screen.
- Avoid horizontal page overflow.
- Text in cards/buttons must not overlap or overflow.
- Header must stay compact on narrow screens:
  - first row: brand, `Интим-карта`, login/profile action;
  - second row: `Добавить анкету` and search if space requires it;
  - avoid a tall three-to-four-row header.

## Maps
- Use OpenStreetMap tiles/attribution for map display.
- Every model/profile must have a real map location:
  - `location.lat`
  - `location.lng`
- Full intim map:
  - Route: `/map`.
  - Shows all models as circular avatar markers.
  - Marker click opens the profile.
  - Must include OpenStreetMap attribution.
- The catalog page may link to `/map`, but the full intim map must be a separate page, not only an anchor section on the catalog.
- Profile page map:
  - Shows the selected model location.
  - Must include OpenStreetMap attribution.
- Do not use a fake decorative grid as the final map implementation.

## Profile Page
- Keep the same dark purple/white TShoo visual language.
- Header remains consistent with catalog.
- Profile page should support:
  - Large media/gallery area.
  - Contact reveal button.
  - Tariffs/prices.
  - Parameters.
  - Description.
  - Preferences/tags.
  - OpenStreetMap section with the profile marker.

## Data Model
- `Profile` should include:
  - `id`
  - `name`
  - `city`
  - `district`
  - `address`
  - `age`
  - `height`
  - `weight`
  - `bust`
  - `prices`
  - `tags`
  - `verified`
  - `photo`
  - `about`
  - `phone`
  - `telegram`
  - `location: { lat: number; lng: number }`
- Stored profiles in localStorage may be older and missing `location`; code must provide a fallback.

## Engineering Constraints
- Use existing Next.js app structure under `app/`.
- Keep changes scoped.
- Preserve existing profile route behavior.
- Run `npm run build` after changes.
- If a dev server is already running, restart it after `next build` before browser verification.
