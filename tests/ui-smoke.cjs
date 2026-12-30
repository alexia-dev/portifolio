const {chromium}=require('playwright');const assert=require('node:assert/strict');const {pathToFileURL}=require('node:url');const path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true});try{const page=await browser.newPage({viewport:{width:430,height:850}});const errors=[];page.route('https://**/*',route=>route.abort());page.on('pageerror',e=>errors.push(e.message));await page.goto(pathToFileURL(path.resolve('projetos.html')).href);
await page.locator('#project-search').fill('reader android');assert.equal(await page.locator('#project-result').textContent(),'1 project found');
await page.locator('#project-tech').selectOption('Kotlin');assert.equal(await page.locator('#project-result').textContent(),'1 project found');
await page.locator('#project-tech').selectOption('Python');assert.match(await page.locator('#project-result').textContent(),/No matching projects/);
await page.locator('#project-reset').click();assert.equal(await page.evaluate('document.activeElement.id'),'project-search');assert.ok(await page.locator('.project-card:visible').count()>=6);
assert.deepEqual(errors,[]);console.log('Portfolio project search, technology filter and reset passed.');}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
