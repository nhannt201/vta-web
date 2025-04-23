

import { strapi } from '@strapi/client';


// Create a singleton Strapi client for reuse across server actions
 const strapiClient = strapi({
  baseURL: process.env.STRAPI_API_URL || 'http://localhost:1337/api',
  auth: process.env.STRAPI_API_TOKEN,
});

export default strapiClient;