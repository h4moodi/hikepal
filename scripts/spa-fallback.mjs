/**
 * The app uses real paths, so a host must answer every path with index.html.
 * Netlify reads public/_redirects. GitHub Pages has no such file: it serves
 * 404.html when it does not recognise a path, so index.html is copied there.
 * The app then renders the right screen, whatever the path was.
 */
import { copyFileSync, existsSync } from 'node:fs'

const from = 'dist/index.html'
const to = 'dist/404.html'

if (!existsSync(from)) {
  console.error(`spa-fallback: ${from} is not there. Run the build first.`)
  process.exit(1)
}

copyFileSync(from, to)
console.log(`spa-fallback: ${to} written, so unknown paths open the app.`)
