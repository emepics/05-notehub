# NoteHub • Search and mutations

A Vite application for browsing, creating and deleting notes. TanStack Query refreshes cached pages after mutations. Formik and Yup validate titles, content and tags.

## Getting started

1. Use Node.js 22.12 or later and run `npm ci`.
2. Set `VITE_NOTEHUB_TOKEN` to a dedicated disposable [NoteHub course token](https://notehub-public.goit.study/api/docs) in an untracked `.env.local`. This course configuration exposes the value to the browser. Use only disposable training data. Do not deploy private credentials.
3. Run `npm run dev` and open the local URL printed by the framework.

## Vercel deployment

Set only NOTEHUB_TOKEN as a sensitive Production variable, without the Bearer prefix. Leave VITE_NOTEHUB_TOKEN unset on Vercel. The server function in api/notes.js adds the authorization header. Anyone using the demo can read, create and delete notes, so use a dedicated training collection with no private data.

## Checks

Run `npm run lint` and `npm run build`. Use `npm run preview` for the production build.

Open the list, search by title and switch pages. Create a test note with a title of 3–50 characters. Delete only the test note and check the refreshed list.

## Credits

[Roman Havryliuk](https://github.com/emepics) • GoIT module 5. [GoIT styles and course resources](https://github.com/goitacademy/react-notehub-styles) are credited in GOIT-LICENSE.txt.
