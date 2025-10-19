import { baseApiUrl } from '@/utils/config'

function generateNewsSiteMap(data) {
	return `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  This XML file contain${data?.news?.length > 1 ? 's' : ''} ${data?.news?.length} Url${data?.news?.length > 1 ? 's' : ''}
  ${data?.news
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
	// Fetch news data dynamically
	const response = await fetch(`${baseApiUrl}/sitemap/news`)
	const data = await response.json()

	// Generate XML sitemap
	const sitemap = generateNewsSiteMap(data)

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml'
		}
	})
}
