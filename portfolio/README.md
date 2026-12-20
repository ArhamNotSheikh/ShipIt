# Arham — Portfolio

Static React + Vite site, served by Nginx in Docker.

## Run locally
```bash
npm ci
npm run dev        # http://localhost:5173
npm run lint && npm test && npm run build   # Jenkins-friendly
npm run preview    # serve dist/
```

## Docker
```bash
docker build -t arham-portfolio .
docker run --rm -p 8080:80 arham-portfolio
curl -i http://localhost:8080/health   # 200 ok
# open http://localhost:8080
```

## Edit content
`src/data/site.js` (name, links, about, education), `skills.js`, `projects.js`.
Empty `email` / `linkedin` / `demo` values are hidden automatically.
