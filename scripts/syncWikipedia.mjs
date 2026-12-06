import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '.env' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY,
);

const apiUrl = 'https://en.wikipedia.org/w/api.php';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWikipedia(params) {
  for (let attempt = 0; attempt < 5; attempt++) {
    await sleep(5000);

    const response = await fetch(`${apiUrl}?${new URLSearchParams(params)}`, {
      headers: {
        'User-Agent': 'PlacesThatFeelFake/1.0',
      },
    });

    if (response.status === 429) {
      if (attempt === 4) throw new Error('Wikipedia retry limit reached.');

      const retryAfter = response.headers.get('Retry-After');
      const retryDelay = retryAfter
        ? Number.isFinite(Number(retryAfter))
          ? Number(retryAfter) * 1000
          : Date.parse(retryAfter) - Date.now()
        : 0;

      const delay = Math.max(30000 * (2 ** attempt), retryDelay || 0);

      console.log(`Rate limited. Retrying in ${Math.ceil(delay / 1000)} seconds...`);

      await sleep(delay);
      continue;
    }

    if (!response.ok) throw new Error(`Wikipedia request failed: ${response.status}`);

    const data = await response.json();

    if (data.error) throw new Error(data.error.info);

    return data;
  }

  throw new Error('Wikipedia retry limit reached.');
}

async function getWikipediaData(title) {
  const data = await fetchWikipedia({
    action: 'query',
    titles: title,
    prop: 'extracts|pageimages',
    exintro: '1',
    explaintext: '1',
    pithumbsize: '1200',
    pilicense: 'free',
    redirects: '1',
    format: 'json',
    formatversion: '2',
  });

  const page = data.query.pages[0];

  if (page.missing) throw new Error('Wikipedia article not found.');

  let image = null;
  let imageAuthor = null;
  let imageLicense = null;
  let imageSource = null;
  let imageLicenseUrl = null;

  if (page.pageimage) {
    const imageData = await fetchWikipedia({
      action: 'query',
      titles: `File:${page.pageimage}`,
      prop: 'imageinfo',
      iiprop: 'url|extmetadata',
      format: 'json',
      formatversion: '2',
    });

    const imageInfo = imageData.query.pages[0]?.imageinfo?.[0];
    const metadata = imageInfo?.extmetadata;

    imageAuthor = metadata?.Artist?.value || null;
    imageLicense = metadata?.LicenseShortName?.value || null;
    imageSource = imageInfo?.descriptionurl || null;
    imageLicenseUrl = metadata?.LicenseUrl?.value || null;

    if (imageLicense && imageSource && imageAuthor) {
      image = page.thumbnail?.source || null;
    }
  }

  return {
    description: page.extract || 'No description available.',
    image,
    image_author: imageAuthor,
    image_license: imageLicense,
    image_source: imageSource,
    image_license_url: imageLicenseUrl,
    wiki_updated_at: new Date().toISOString(),
  };
}

async function syncLocations() {
  const { data: locations, error } = await supabase.from('locations').select('id, name, wiki_title').is('wiki_updated_at', null);

  if (error) throw new Error(error.message);

  if (locations.length === 0) {
    console.log('All locations are already synchronized.');
    return;
  }

  let successful = 0;
  let failed = 0;

  console.log(`Synchronizing ${locations.length} remaining locations...\n`);

  for (const [index, location] of locations.entries()) {
    try {
      const wikipediaData = await getWikipediaData(location.wiki_title);

      const { error } = await supabase.from('locations').update(wikipediaData).eq('id', location.id);

      if (error) throw new Error(error.message);

      successful++;
      console.log(`[${index + 1}/${locations.length}] Updated: ${location.name}`);
    } catch (err) {
      failed++;
      console.error(`[${index + 1}/${locations.length}] Failed: ${location.name} - ${err.message}`);

      if (err.message === 'Wikipedia retry limit reached.') {
        console.log('Stopping synchronization due to rate limiting.');
        break;
      }
    }
  }

  console.log('\nSynchronization complete.');
  console.log(`Successful: ${successful}`);
  console.log(`Failed: ${failed}`);
  console.log(`Remaining: ${locations.length - successful}`);

  if (failed > 0) process.exitCode = 1;
}

syncLocations().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});