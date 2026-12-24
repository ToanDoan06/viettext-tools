# VietText Tools

Bộ công cụ xử lý văn bản tiếng Việt trực tiếp trong trình duyệt. A local-first Vietnamese text utility.

## Features / Tính năng
- Remove accents, normalize NFC, clean whitespace, deduplicate lines, change case, generate slugs.
- Count Unicode code points, whitespace-separated tokens and lines; copy or export TXT.
- Vietnamese and English interface. No external dependencies or text uploads.

## Run locally
Run `python -m http.server 8000` and open http://localhost:8000. ES modules require HTTP rather than opening index.html directly.

## Tests
With Node.js 22, run `node --test`.

## Deploy
Upload the project files to a public GitHub repository. Settings > Pages > Deploy from a branch > main > /(root) > Save.

## Limitations
Word count is whitespace-based, not Vietnamese linguistic segmentation. Accent removal also removes combining marks from other languages. Character count is Unicode code points, not grapheme clusters.

## Contributing
See CONTRIBUTING.md. MIT license.
