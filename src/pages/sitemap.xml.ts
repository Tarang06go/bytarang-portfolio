import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { navigation } from '../data/profile';
export const GET: APIRoute = async ({ site }) => {
  const notes = await getCollection('notes', ({data})=>!data.draft);
  const urls = ['/', ...navigation.filter(n=>!n.href.includes('#')).map(n=>n.href), '/lab/', ...(notes.length ? ['/notes/'] : []), ...notes.map(n=>'/notes/'+n.id+'/'), ...(await getCollection('work')).map(p=>'/work/'+p.id+'/')];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+new URL(path,site).href+'</loc></url>').join('')+'</urlset>';
  return new Response(xml, {headers: {'Content-Type':'application/xml'}});
};
