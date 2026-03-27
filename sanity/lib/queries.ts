import { defineQuery } from 'next-sanity';

export const LANDING_PAGE_QUERY = defineQuery(`
  *[_type == "landingPage"][0] {
    heroTitle,
    heroSubtitle,
    heroImage,
    manifestoText
  }
`);
