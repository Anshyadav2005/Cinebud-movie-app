# Movie App

A movie browsing web app built with React and the TMDB API. You can browse movies, search, read details and watch trailers.

**Live demo:**https://cinebud-movie-app.vercel.app/


## Screenshots

| Desktop | Mobile |
|:---:|:---:|
| ![Desktop](public/assets/Desktop.webp) | ![Mobile](public/assets/mobile.webp) |

## Features

- Featured movie on the home page, picked at random from today's trending list
- Popular, Top Rated and Upcoming movie lists
- "View All" page for each list
- Movie search
- Movie details page with genres, runtime and rating
- Trailer playback with YouTube
- Custom 404 page

## Tech Stack

- React 19
- Vite
- React Router
- Tailwind CSS 4
- Lucide React (icons)
- TMDB API
- Vercel (hosting)

## Run Locally

1. Clone the project

   ```bash
   git clone https://github.com/Anshyadav2005/Movie-app.git
   cd Movie-app
   ```

2. Install packages

   ```bash
   npm install
   ```

3. Create a `.env` file in the root folder and add your TMDB read access token

   ```
   VITE_TMDB_TOKEN=your_token_here
   ```

4. Start the app

   ```bash
   npm run dev
   ```

## What I Learned

- Fetching data from a REST API with `fetch` and `Promise.all`
- Routing with dynamic URL parameters and search parameters
- Building reusable React components

## Author

**Ansh Yadav**: [GitHub](https://github.com/Anshyadav2005)

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.
