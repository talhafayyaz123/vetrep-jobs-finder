import { baseApiUrl } from '@/utils/config'

function generateJobsSiteMap(data) {
	return `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  This XML file contain${data?.jobs?.length > 1 ? 's' : ''} ${data?.jobs?.length} Url${data?.jobs?.length > 1 ? 's' : ''}
  ${data?.jobs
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
	// Fetch Jobs data dynamically
	const response = await fetch(`${baseApiUrl}/sitemap/jobs`)
	const data = await response.json()

	// Generate XML sitemap
	const sitemap = generateJobsSiteMap(data)

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml'
		}
	})
}
