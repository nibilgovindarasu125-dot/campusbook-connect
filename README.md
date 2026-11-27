# Campus Shelf — College Book Exchange

A small, browser-only prototype for passing textbooks between students on the same campus. Seniors can list a book as free, lendable, or low-cost; juniors can search and request available books. When a senior accepts, the listing is reserved and both views show contact details and a meetup suggestion. Seniors can then mark it handed over.

## Run it

- Open `index.html` directly in a modern browser, or use VS Code’s **Live Server** extension.
- No packages, build step, backend, or login are needed.
- Choose **I’m a senior** or **I’m a junior**, then save a name. The chosen role and name are saved in this browser.

The app seeds 12 sample listings on first load. All demo books, requests, identity, and meetup suggestions are stored in that browser’s `localStorage`; they are not shared with other devices.

## Reset sample data

Open the browser’s developer console on the app page and run:

```js
localStorage.removeItem("campus-shelf-books-v1");
localStorage.removeItem("campus-shelf-identity-v1");
localStorage.removeItem("campus-shelf-meetup-v1");
location.reload();
```

Reloading seeds the original 12 sample books again.

## Prototype notes

- This demo has no authentication or server-side persistence. Use test contact details.
- The default meetup suggestion is “Library entrance, 4 PM” and can be changed on an accepted listing.
- The stats banner estimates savings from books marked handed over; it is illustrative, not financial reporting.

## Ideas for a next version

- Add a real backend and shared database so listings and requests sync across students.
- Add college email login and verification.
- Add request and handoff notifications.
- Add ISBN lookup to fill book details faster.
- Add a wanted board where juniors can post books they need.
