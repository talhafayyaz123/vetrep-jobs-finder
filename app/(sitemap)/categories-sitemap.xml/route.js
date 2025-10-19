import { baseApiUrl } from '@/utils/config'

function generateCategoriesSiteMap(data) {
	return `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
   This XML file contain${data?.categories?.length > 1 ? 's' : ''} ${data?.categories?.length} Url${data?.categories?.length > 1 ? 's' : ''}
  ${data?.categories
		?.map(({ loc, lastmod, priority, changefreq }) => {
			return `<url>
                <loc>${loc}</loc>
                <lastmod>${lastmod}</lastmod>
                <changefreq>${changefreq}</changefreq>
                <priority>${priority}</priority>
            </url>`
		})
		.join('')}
  </urlset>`
}

export async function GET() {
	// Fetch Categories data dynamically
	const response = await fetch(`${baseApiUrl}/sitemap/category`)
	const data = await response.json()

	// Generate XML sitemap
	const sitemap = generateCategoriesSiteMap(data)

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml'
		}
	})
}
