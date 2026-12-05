# Campus Shelf — College Book Exchange

A browser-only campus textbook exchange prototype. Students can browse and request books, list books to share, track requests through handoff, and post books they are looking for on the Wanted board.

## What it includes

- Search available books by title or author and filter by college, department, study year, and condition.
- List, edit, or remove books as free, lendable, or low-cost.
- Request a book, accept or decline requests, suggest a meetup, and confirm handoff.
- Post wanted books as a junior; seniors can contact the requester, who can mark the request found or remove it.
- Dashboard stats for completed handoffs, book requests, and estimated savings.
- A cinematic bookshelf intro: a featured book slides free, opens at center, and reveals the app as its page turns. Also includes scroll reveals, layered hero parallax, interactive book-card tilt and cover shine, animated stats, seasonal effects, and a handoff celebration; honors reduced-motion preferences.

## Run it

- Open `index.html` directly in a modern browser, or use VS Code’s **Live Server** extension.
- No packages or build step are needed. The student area is browser-only; the separate demo admin route uses a session login.
- The app opens to one sign-in page with separate Junior and Senior forms. After sign-in, each role sees its own dashboard in the same web app.

## Student demo logins

| Role | Username | Password | Demo identity |
| --- | --- | --- | --- |
| Junior | `dharun` | `dharun123` | Dharun |
| Junior | `harish` | `harish123` | Harish |
| Senior | `monish` | `monish123` | Monish |
| Senior | `arjun` | `arjun123` | Arjun Menon |

Use **Sign out** in the header to return to the sign-in page and switch roles.

## Admin area

- Open the separate admin web page at `/admin`, for example `http://127.0.0.1:4173/admin`.
- The direct file route is `/admin.html`; `#admin` is also supported for the legacy route.
- Demo credentials: username `admin`, password `nibilgovind1`.
- The admin route is separate from student navigation and does not appear in the normal interface.
- The admin area can review and delete listings, wanted posts, and restore the sample data.
- This remains a browser-only prototype: credentials and admin access are not server-side security.

## Junior and senior roles

- Juniors can browse and request books, then follow progress under **My requests**.
- Seniors see incoming orders only for books matching their profile name and college, and can accept or decline requests, suggest a meetup, and mark a book handed over.
- Requests are saved in browser storage and appear immediately in the same browser or across tabs. This prototype does not sync data across devices.
- Monish has *Discrete Mathematics*, *Data Structures and Algorithms*, and *Database System Concepts* listed at Greenfield College.

The app seeds 38 sample listings and three wanted posts on first load, including listings for PSGiTech College’s AI & Data Science department. All demo books, wanted posts, requests, identity, and meetup suggestions are stored in that browser’s `localStorage`; they are not shared with other devices.

## Reset sample data

Open the browser’s developer console on the app page and run:

```js
localStorage.removeItem("campus-shelf-books-v1");
localStorage.removeItem("campus-shelf-wanted-v1");
localStorage.removeItem("campus-shelf-identity-v1");
localStorage.removeItem("campus-shelf-meetup-v1");
location.reload();
```

Reloading seeds the current 38 sample books again.

## Prototype notes

- Student credentials and data are browser-only; usernames and passwords are visible in the app code and are not secure authentication. There is no server-side persistence. Use test contact details.
- Contact details on open wanted posts are visible to 3rd/final-year students and the requester. Do not enter real personal information.
- The default meetup suggestion is “Library entrance, 4 PM” and can be changed on an accepted listing.
- The stats banner estimates savings from books marked handed over; it is illustrative, not financial reporting.
- Motion is decorative only. Users who enable reduced motion in their device settings see the same interface without animation or smooth scrolling.

## Suggested demo walkthrough

1. Sign in through the Junior form with `dharun / dharun123`, browse for *Discrete Mathematics*, and send a request.
2. Sign out and use the Senior form with `monish / monish123`; the request appears in **Incoming orders**.
3. Accept the request, then mark the book handed over.
4. Sign back in as Dharun and check **My requests** for the updated status.

## Ideas for a next version

- Add a real backend and shared database so listings and requests sync across students.
- Add college email login and verification.
- Add notifications and match new listings against wanted posts.
- Add ISBN lookup to fill book details faster.
- Add book photos and image storage.
