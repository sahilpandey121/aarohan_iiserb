import {test, expect} from '@playwright/test';

test('minimal cover, fullscreen and event discovery', async ({page}) => {
  await page.goto('./');
  await expect(page.locator('audio')).toHaveCount(0);
  await expect(page.locator('h1 svg')).toBeVisible();
  await expect(page.locator('.hero-copy a')).toHaveCount(1);
  await page.getByRole('button', {name:'Fullscreen'}).click();
  await page.getByRole('button', {name:'Exit fullscreen'}).click();
  await page.getByText('Explore Events', {exact:true}).first().click();
  await expect(page.locator('#events h2')).toBeInViewport();
  await page.getByRole('button', {name:'Technical', exact:true}).click();
  await expect(page.locator('.poster')).toHaveCount(2);
  await page.getByText('RoboWars').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('link', {name:'FAQs'}).click();
  await page.locator('summary').first().click();
  await expect(page.getByText('Get directions', {exact:false})).toBeVisible();
});

test('old links return to the festival with no account API calls', async ({page}) => {
  const calls = [];
  page.on('request', r => { if (r.url().includes('/api/')) calls.push(r.url()); });
  for (const path of ['login','register','dashboard','admin','#leaderboard']) {
    await page.goto('./' + path);
    await expect(page.locator('h1')).toHaveText('Aarohan');
    await expect(page.locator('body')).not.toContainText(/login|register|leaderboard|delegate pass|dashboard|referral|earn points/i);
  }
  expect(calls).toHaveLength(0);
});

test('mobile gallery, original posts and organiser contact links', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('./');
  await page.getByLabel('Open menu').click();
  await page.getByRole('link',{name:'Gallery',exact:true}).click();
  await page.locator('.album button').first().click();
  await expect(page.locator('.lightbox img')).toHaveJSProperty('complete',true);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.lightbox span')).toContainText('Vibhor');
  await page.keyboard.press('Escape');
  await expect(page.locator('.performers a')).toHaveCount(4);
  await page.getByRole('link',{name:'Contact',exact:true}).click();
  await expect(page.locator('#contact h2')).toBeInViewport();
  const contacts = page.locator('#contact article');
  await expect(contacts).toHaveCount(3);
  for (const [i, [name, number, email]] of [
    ['Kushal Varshney', '6398618110', 'kushalv24'],
    ['Om Sahu', '6263360336', 'omsahu24'],
    ['Tannishtha Bhattacharya', '9088058000', 'tannishtha24']
  ].entries()) {
    await expect(contacts.nth(i).locator('h3')).toHaveText(name);
    await expect(contacts.nth(i).locator('a').first()).toHaveAttribute('href','tel:+91'+number);
    await expect(contacts.nth(i).locator('a').last()).toHaveAttribute('href','mailto:'+email+'@iiserb.ac.in');
  }
  expect(await page.evaluate(()=>document.body.scrollWidth)).toBe(390);
});

test('schedule responds to filters and shows tentative details', async ({page})=>{
  await page.goto('./');
  await expect(page.locator('.schedule button')).toHaveCount(9);
  await page.getByRole('button',{name:'Workshops'}).click();
  await expect(page.locator('.schedule button')).toHaveCount(3);
  await page.getByText('Heritage Walk').click();
  await expect(page.getByRole('dialog')).toContainText('Day 3 (tentative)');
  await page.getByLabel('Close details').click();
});

test('saved events survive a reload and can be removed', async ({page})=>{
  await page.goto('./');
  await page.getByRole('button',{name:/Battle of Bands/}).click();
  await page.getByText('Save event',{exact:true}).click();
  await page.getByLabel('Close details').click();
  await page.reload();
  await page.getByText('Saved (1)').click();
  await expect(page.locator('.poster')).toHaveCount(1);
  await page.locator('.poster').click();
  await page.getByRole('dialog').getByText('Saved',{exact:true}).click();
  await page.getByLabel('Close details').click();
  await expect(page.locator('.poster')).toHaveCount(0);
});
