import {chromium} from '@playwright/test';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
const page=await browser.newPage({reducedMotion:'reduce'});
page.on('pageerror',e=>console.log(e.message));
page.on('response',res=>{if(res.status()>=400)console.log(res.status(),res.url())});
await page.goto('http://127.0.0.1:5173/fest_aarohan/',{waitUntil:'networkidle'});
for(const [width,height] of [[1440,900],[390,844],[892,877],[768,1024],[1280,720],[320,630]]){
 await page.setViewportSize({width,height});
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:join(tmpdir(),'ar'+width+'.png')});
 console.log(width,await page.evaluate(()=>[document.body.scrollWidth, document.querySelector('h1')?.getBoundingClientRect().width]));
}
await page.setViewportSize({width:1280,height:820});
await page.getByText('Explore Events',{exact:true}).first().click();
await page.screenshot({path:join(tmpdir(),'ar-events.png')});
await page.getByRole('link',{name:'Gallery',exact:true}).click(); await page.locator('.album img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
await page.screenshot({path:join(tmpdir(),'ar-gallery.png')});
for(const width of [1280,390]){
  await page.setViewportSize({width,height:850});
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.screenshot({path:join(tmpdir(),'ar-contact'+width+'.png')});
}
await page.goto(new URL('../Aarohan-Proposal.html',import.meta.url).href,{waitUntil:'domcontentloaded',timeout:18000});
await page.locator('#present').click();
await page.waitForFunction(()=>!!document.fullscreenElement);
await page.locator('#present').click();
await page.locator('button[onclick="openModal()"]').click();
console.log('Budget visible',await page.locator('#budgetModal').isVisible());
await page.keyboard.press('Escape');
console.log('Budget hidden',await page.locator('#budgetModal').isHidden());
}finally{await browser.close()}
