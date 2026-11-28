const fs = require('fs');

function testJsonLd() {
  const schemaFile = require('../src/lib/seo-schema.ts');
  console.log('Validating Schema.org objects:');
  console.log('1. Person:', schemaFile.PERSON_SCHEMA['@type'], schemaFile.PERSON_SCHEMA.name);
  console.log('2. WebSite:', schemaFile.WEBSITE_SCHEMA['@type'], schemaFile.WEBSITE_SCHEMA.name);
  console.log('3. ProfilePage:', schemaFile.PROFILE_PAGE_SCHEMA['@type'], schemaFile.PROFILE_PAGE_SCHEMA.name);
  console.log('4. PortfolioWorks:', schemaFile.PORTFOLIO_WORKS_SCHEMA['@type'], schemaFile.PORTFOLIO_WORKS_SCHEMA.name);
}

function testHtmlFiles() {
  const files = ['dest/index.html', 'dest/about.html'];
  for (const f of files) {
    const html = fs.readFileSync(f, 'utf-8');
    const regex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
    let match;
    let count = 0;
    while ((match = regex.exec(html)) !== null) {
      count++;
      try {
        const parsed = JSON.parse(match[1]);
        console.log(`[${f}] JSON-LD Block #${count} valid JSON! @type: ${parsed['@type']}`);
      } catch (err) {
        console.error(`[${f}] JSON-LD Block #${count} ERROR:`, err.message);
        process.exit(1);
      }
    }
    console.log(`[${f}] Total valid JSON-LD blocks: ${count}`);
  }
}

try {
  testHtmlFiles();
  console.log('\nAll JSON-LD blocks validated successfully!');
} catch (err) {
  console.error(err);
  process.exit(1);
}

