# Campus Shelf — College Book Exchange

A browser-only campus textbook exchange prototype. Students can browse and request books, list books to share, track requests through handoff, and post books they are looking for on the Wanted board.

## What it includes

- Search available books by title or author and filter by college, department, study year, and condition.
- List, edit, or remove books as free, lendable, or low-cost.
- Request a book, accept or decline requests, suggest a meetup, and confirm handoff.
- Post wanted books as a junior; seniors can contact the requester, who can mark the request found or remove it.
- Dashboard stats for completed handoffs, book requests, and estimated savings.
- Scroll-triggered reveals, layered hero parallax, a slowly shifting blue gradient, staggered headline, floating artwork, interactive book-card tilt and cover shine, animated stats, page transitions, a scroll progress indicator, seasonal effects (including Christmas lights and snowfall in winter), and a handoff celebration; honors reduced-motion preferences.

## Run it

- Open `index.html` directly in a modern browser, or use VS Code’s **Live Server** extension.
- No packages, build step, backend, or login are needed.
- Select 1st, 2nd, 3rd, or Final year, add your college and department, then save your profile. The profile is saved in this browser.

The app seeds 12 sample listings and three wanted posts on first load. All demo books, wanted posts, requests, identity, and meetup suggestions are stored in that browser’s `localStorage`; they are not shared with other devices.

## Reset sample data

Open the browser’s developer console on the app page and run:

```js
localStorage.removeItem("campus-shelf-books-v1");
localStorage.removeItem("campus-shelf-wanted-v1");
localStorage.removeItem("campus-shelf-identity-v1");
localStorage.removeItem("campus-shelf-meetup-v1");
location.reload();
```

Reloading seeds the original 12 sample books again.

## Prototype notes

- This demo has no authentication or server-side persistence. Use test contact details.
- Contact details on open wanted posts are visible to 3rd/final-year students and the requester. Do not enter real personal information.
- The default meetup suggestion is “Library entrance, 4 PM” and can be changed on an accepted listing.
- The stats banner estimates savings from books marked handed over; it is illustrative, not financial reporting.
- Motion is decorative only. Users who enable reduced motion in their device settings see the same interface without animation or smooth scrolling.

## Suggested demo walkthrough

1. Select 1st or 2nd year, save your college profile, and post a book on the Wanted board.
2. Select 3rd or Final year to view the open request and contact the student.
3. Sell or exchange a book from 3rd/final-year mode, switch to 1st/2nd year mode, and request it from the College bar.
4. As the 3rd/final-year student, accept the request and mark the book handed over after the meetup.

## Ideas for a next version

- Add a real backend and shared database so listings and requests sync across students.
- Add college email login and verification.
- Add notifications and match new listings against wanted posts.
- Add ISBN lookup to fill book details faster.
- Add book photos and image storage.
