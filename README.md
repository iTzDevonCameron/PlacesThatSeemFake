# Places That Feel Fake

An interactive web application for discovering extraordinary real world locations that seem too surreal to exist.

Places That Feel Fake showcases geographical exploration, photography, and educational information to some of the most unusual places found on Earth.

## Live Website

https://places-that-seem-fake.vercel.app

## Features

- **Random Discovery** — Discover extraordinary locations with the click of a button.
- **Explore Locations** — Browse a curated collection of 50 real-world destinations.
- **Search and Filtering** — Find locations by name, country, or category.
- **Interactive World Map** — Explore geographical locations through an interactive map with selectable markers.
- **User Authentication** — Create an account, log in, and manage your personal collection.
- **My Archive** — Save and revisit your favorite locations across sessions.
- **Light and Dark Mode** — Switch between two visual themes.
- **Wikipedia Integration** — Access educational descriptions, photography, and original sources.
- **Image Attribution** — Display image creators, licensing information, and source links.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type-safe development |
| Material UI | Components and styling |
| Tailwind CSS | Utility-based styling |
| Supabase | Database and authentication |
| PostgreSQL | Data storage |
| Leaflet | Interactive world map |
| OpenStreetMap | Map tiles |
| Wikipedia API | Location information and imagery |
| Vercel | Hosting and deployment |

## Location Categories

- Geological Anomalies
- Natural Phenomena
- Unusual Ecosystems
- Surreal Landscapes

## Project Structure

```text
placesthatseemfake/
├── app/
│   ├── archive/
│   ├── explore/
│   ├── login/
│   ├── map/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── context/
├── lib/
├── scripts/
├── types/
├── next.config.ts
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Supabase account and configured database

### Installation

Clone the repository:

```bash
git clone https://github.com/iTzDevonCameron/PlacesThatSeemFake.git
cd PlacesThatSeemFake
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Database

The application uses Supabase with two primary database tables:

| Table | Purpose |
|---|---|
| `locations` | Stores geographical information, descriptions, images, coordinates, and attribution metadata. |
| `favorites` | Stores relationships between authenticated users and their saved locations. |

Row Level Security policies restrict users to accessing and managing their own saved locations while allowing public access to location information.

## Wikipedia Synchronization

Location descriptions, images, and attribution metadata are retrieved through the Wikipedia API and stored in Supabase.

The synchronization script is located at:

```text
scripts/syncWikipedia.mjs
```

To run the synchronization script, add your Supabase secret key to your local `.env` file:

```env
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Then run:

```bash
node scripts/syncWikipedia.mjs
```

The secret key is intended for local administrative use only and must never be exposed to the browser or committed to version control.

## Production Build

```bash
npm run build
npm start
```

The application is deployed using Vercel with GitHub integration.

## Data Sources and Attribution

- Location descriptions are sourced from Wikipedia under CC BY-SA 4.0.
- Images are sourced through Wikipedia and Wikimedia Commons and remain subject to their individual licenses.
- Map data is provided by OpenStreetMap contributors.
- Original source links and available attribution information are displayed throughout the application.

## Future Improvements

- Additional locations and categories
- Personalized location recommendations
- Verified email registration and password recovery
- User-created collections
- Improved accessibility
- Enhanced map filtering

## Author

**Devon Robinson**

[GitHub](https://github.com/iTzDevonCameron)

---

*Earth is stranger than you think.*
