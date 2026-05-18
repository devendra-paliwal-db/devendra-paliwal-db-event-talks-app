const fs = require('fs');

const htmlTemplate = fs.readFileSync('index.html.template', 'utf8');
const cssContent = fs.readFileSync('style.css', 'utf8');
const scriptContent = fs.readFileSync('script.js', 'utf8');
const talkDataContent = fs.readFileSync('talkData.js', 'utf8');

let finalHtml = htmlTemplate.replace(
    '<style id="main-style"></style>',
    `<style id="main-style">
${cssContent}
</style>`
);

finalHtml = finalHtml.replace(
    '<script id="talk-data-script"></script>',
    `<script id="talk-data-script">
${talkDataContent}
</script>`
);

finalHtml = finalHtml.replace(
    '<script id="main-script"></script>',
    `<script id="main-script">
${scriptContent}
</script>`
);

fs.writeFileSync('index.html', finalHtml, 'utf8');
console.log('Successfully generated index.html');