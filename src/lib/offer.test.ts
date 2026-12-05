import { describe, expect, it } from 'vitest';
import { FARM_OFFER, SUPPORT_EMAIL, EBOOK_PAYMENT_URL, WHATSAPP_DISPLAY, SMART_TRACKER_URL, DIGITAL_STORE_URL } from './site';
import { chapters } from './agri-content';

describe('Official launch offer', () => {
 it('launches on 1 January 2027', () => expect(FARM_OFFER.launchDate).toBe('2027-01-01'));
 it('costs ₹99 per month', () => expect(FARM_OFFER.monthly).toBe(99));
 it('costs ₹799 per year', () => expect(FARM_OFFER.yearly).toBe(799));
 it('includes 15 trial days', () => expect(FARM_OFFER.trialDays).toBe(15));
 it('prices the launch e-book at ₹75 instead of ₹149', () => {expect(FARM_OFFER.ebook).toBe(75);expect(FARM_OFFER.ebookOriginal).toBe(149);});
 it('provides 15 chapters in three groups of five', () => {expect(chapters).toHaveLength(15);expect([chapters.slice(0,5).length,chapters.slice(5,10).length,chapters.slice(10,15).length]).toEqual([5,5,5]);});
 it('includes the e-book with the ₹799 annual plan', () => { expect(FARM_OFFER.yearly).toBe(799); expect(FARM_OFFER.ebook).toBe(75); expect(FARM_OFFER.yearlyIncludesEbook).toBe(true); });
 it('sends PRO plans and demo to the Smart Tracker', () => expect(SMART_TRACKER_URL).toBe('https://gavran-farm.lovable.app'));
 it('sends the hero store to the poultry pathshala', () => expect(DIGITAL_STORE_URL).toBe('https://gavran-poultry-pathshala.lovable.app'));
 it('uses the supplied payment destination', () => expect(EBOOK_PAYMENT_URL).toBe('https://rzp.io/rzp/gavranfarm-ebook'));
 it('uses the new support phone', () => expect(WHATSAPP_DISPLAY).toBe('+91 9185266472'));
 it('uses the official support email', () => expect(SUPPORT_EMAIL).toBe('support@gavranfarm.in'));
});
