import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { ADS_BUDGETS, ADS_FAQS, EMPTY_ADS_LEAD, validateAdsLead } from '../src/adsLanding';
import { EMPTY_LEAD, mailtoFallback } from '../src/lead';
import { BUDGET_RANGES } from '../src/pricing';
import { HOME_FAQS, WEBSITE_PACKAGES } from '../src/siteContent';
import { POST } from '../app/api/website-enquiry/route';

test('the home and campaign FAQs use the shared website price', () => {
  for (const faqs of [HOME_FAQS, ADS_FAQS]) {
    assert.match(JSON.stringify(faqs), /₹6,999/);
    assert.doesNotMatch(JSON.stringify(faqs), /\$1,200|\$2,500|\$5,000/);
  }
});

test('enquiry forms use the same budget options and package prices', () => {
  assert.deepEqual(ADS_BUDGETS, ['Under ₹6,999', '₹6,999', 'Above ₹6,999', 'Not sure yet']);
  assert.deepEqual(ADS_BUDGETS, BUDGET_RANGES);
  const fields = { ...EMPTY_ADS_LEAD, name: 'Test', email: 'test@example.com', phone: '+91 98765 43210' };
  for (const budget of ADS_BUDGETS) {
    assert.deepEqual(validateAdsLead({ ...fields, budget }), {});
  }
  assert.ok(validateAdsLead({ ...fields, budget: 'invalid' }).budget);
  for (const pkg of WEBSITE_PACKAGES) {
    const mail = mailtoFallback('test@example.com', { ...EMPTY_LEAD, packageSlug: pkg.slug });
    assert.ok(decodeURIComponent(mail).includes(`${pkg.name} (from ₹6,999)`));
  }
});

test('the campaign endpoint uses one price across countries and still accepts an open legacy form', async () => {
  const previous = process.env.WEBSITE_ENQUIRY_MODE;
  const originalFetch = globalThis.fetch;
  const messages: string[] = [];
  process.env.WEBSITE_ENQUIRY_MODE = 'live';
  globalThis.fetch = async (_url, init) => {
    messages.push(JSON.parse(init!.body as string).message);
    return new Response(JSON.stringify({ ok: true }));
  };
  try {
    for (const [country, cookie, budget] of [
      ['IN', '', '₹6,999'],
      ['US', 'wts_pricing_market=international', '₹6,999'],
      ['GB', 'wts_pricing_market=international', '$1,200 – $2,500'],
    ]) {
      const request = new NextRequest('https://example.test/api/website-enquiry', {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-vercel-ip-country': country, cookie },
        body: JSON.stringify({
          ...EMPTY_ADS_LEAD, name: 'Test', email: `${messages.length}@example.test`,
          phone: '+91 98765 43210', budget, startedAt: Date.now() - 5000,
        }),
      });
      assert.equal((await POST(request)).status, 200);
      assert.match(messages.at(-1)!, /starting at ₹6,999/);
    }
  } finally {
    globalThis.fetch = originalFetch;
    if (previous === undefined) delete process.env.WEBSITE_ENQUIRY_MODE;
    else process.env.WEBSITE_ENQUIRY_MODE = previous;
  }
});
