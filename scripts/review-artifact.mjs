// Assemble the review page as one self-contained HTML document body for publishing:
// title + meta + fonts + inline CSS + markup + inline module script.
import { readFileSync, writeFileSync } from 'node:fs';

const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/review-artifact.mjs <out.html>');
const css = readFileSync('demo/review.css', 'utf8');
const body = readFileSync('demo/review-body.html', 'utf8');
const js = readFileSync('demo/build/review.js', 'utf8').replace(/<\/script/gi, '<\\/script');
const html = `<title>Animated Appliances Renderings</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Roboto:wght@400;500;700&family=Space+Grotesk:wght@500;600&display=swap">
<style>
${css}
</style>
${body}
<script type="module">
${js}
</script>
`;
writeFileSync(out, html);
console.log(`wrote ${out} (${(html.length / 1024).toFixed(0)} KB)`);
