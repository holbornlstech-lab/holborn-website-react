import { Header } from './components/Header.js';
import { Footer } from './components/Footer.js';

export function createPage(content) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Holborn Notary</title>
      </head>
      <body>
        ${Header()}
        ${content}
        ${Footer()}
        <script type="module" src="/src/main.js"></script>
      </body>
    </html>
  `;
}