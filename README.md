# Market Point

The project has a React/Vite client in `client/` and a Ruby on Rails API in `server/`.

## Run locally

Start the Rails API in one terminal:

```sh
cd server
bin/rails db:prepare
bin/rails server -b 127.0.0.1 -p 3000
```

Start the React client in a second terminal:

```sh
cd client
npm ci
npm run dev -- --open
```

Vite forwards `/api` requests to Rails on port 3000. The Events page lists saved events. The SQLite database is stored at `server/storage/development.sqlite3`.

The API currently provides `GET /api/events` and `POST /api/events`. An event stores its name, description, selected event types, and a JSON configuration containing the questionnaire, RFQ, auction, lot, and participant details.
