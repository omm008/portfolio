import { writeFileSync } from 'node:fs';
const value=process.env.SITE_URL;
if(!value){console.log('SITE_URL not set; sitemap will be generated after a final domain is chosen.');process.exit(0)}
const url=new URL(value);if(!['https:','http:'].includes(url.protocol))throw new Error('SITE_URL must be a full web URL');
const base=url.origin+url.pathname.replace(/\/$/,'');
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>\n`);
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
console.log(`Sitemap configured for ${base}/`);
