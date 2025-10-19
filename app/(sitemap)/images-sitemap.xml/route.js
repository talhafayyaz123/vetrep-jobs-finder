import { baseApiUrl } from '@/utils/config'

function generateImagesSiteMap(data) {
	return `<?xml version="1.0" encoding="UTF-8"?>
 	<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
 ${data?.about_us
		?.map((about) => {
			return `
      <url>
        <loc>${about.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${about.lastmod}</lastmod>
        <priority>${about.priority}</priority>
        <changefreq>${about.changefreq}</changefreq>

        ${about?.images
					?.map((image) => {
						return `
              <image:image>
                <image:loc>${image.loc.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${image.title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
            `
					})
					.join('')}

      </url>
    `
		})
		.join('')}

  ${data?.states
		?.slice(0, 1)
		?.map((state) => {
			return `
      <url>
        <loc>${state.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${state.lastmod}</lastmod>
        <priority>${state.priority}</priority>
        <changefreq>${state.changefreq}</changefreq>

        ${state?.images
					?.map((image) => {
						return `
              <image:image>
                <image:loc>${image.loc.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${image.title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
            `
					})
					.join('')}

      </url>
    `
		})
		.join('')}
${data?.states
	?.slice(1)
	?.map((state) => {
		return `
      <url>
        <loc>${state.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${state.lastmod}</lastmod>
        <priority>${state.priority}</priority>
        <changefreq>${state.changefreq}</changefreq>
        <image:image>
                <image:loc>${state.image.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${state.image_title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
      </url>
    `
	})
	.join('')}

  ${data?.news
		?.slice(0, 1)
		?.map((news) => {
			return `
      <url>
        <loc>${news.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${news.lastmod}</lastmod>
        <priority>${news.priority}</priority>
        <changefreq>${news.changefreq}</changefreq>

        ${news?.images
					?.map((image) => {
						return `
              <image:image>
                <image:loc>${image.loc.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${image.title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
            `
					})
					.join('')}

      </url>
    `
		})
		.join('')}
${data?.news
	?.slice(1)
	?.map((news) => {
		return `
      <url>
        <loc>${news.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${news.lastmod}</lastmod>
        <priority>${news.priority}</priority>
        <changefreq>${news.changefreq}</changefreq>
        <image:image>
                <image:loc>${news.image.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${news.image_title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
      </url>
    `
	})
	.join('')}


  ${data?.companies
		?.slice(0, 1)
		?.map((company) => {
			return `
      <url>
        <loc>${company.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${company.lastmod}</lastmod>
        <priority>${company.priority}</priority>
        <changefreq>${company.changefreq}</changefreq>

        ${company?.images
					?.map((image) => {
						return `
              <image:image>
                <image:loc>${image.loc.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${image.title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
            `
					})
					.join('')}

      </url>
    `
		})
		.join('')}
${data?.companies
	?.slice(1)
	?.map((company) => {
		return `
      <url>
        <loc>${company.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${company.lastmod}</lastmod>
        <priority>${company.priority}</priority>
        <changefreq>${company.changefreq}</changefreq>
        <image:image>
                <image:loc>${company.image.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${company.image_title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
      </url>
    `
	})
	.join('')}


  ${data?.categories
		?.slice(0, 1)
		?.map((category) => {
			return `
      <url>
        <loc>${category.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${category.lastmod}</lastmod>
        <priority>${category.priority}</priority>
        <changefreq>${category.changefreq}</changefreq>

        ${category?.images
					?.map((image) => {
						return `
              <image:image>
                <image:loc>${image.loc.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${image.title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
            `
					})
					.join('')}

      </url>
    `
		})
		.join('')}
${data?.categories
	?.slice(1)
	?.map((category) => {
		return `
      <url>
        <loc>${category.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${category.lastmod}</lastmod>
        <priority>${category.priority}</priority>
        <changefreq>${category.changefreq}</changefreq>
        <image:image>
                <image:loc>${category.image.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${category.image_title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
      </url>
    `
	})
	.join('')}


  ${data?.jobs
		?.slice(0, 1)
		?.map((job) => {
			return `
      <url>
        <loc>${job.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${job.lastmod}</lastmod>
        <priority>${job.priority}</priority>
        <changefreq>${job.changefreq}</changefreq>

        ${job?.images
					?.map((image) => {
						return `
              <image:image>
                <image:loc>${image.loc.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${image.title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
            `
					})
					.join('')}

      </url>
    `
		})
		.join('')}
${data?.jobs
	?.slice(1)
	?.map((job) => {
		return `
      <url>
        <loc>${job.loc.replace(/&/g, '&amp;')}</loc>
        <lastmod>${job.lastmod}</lastmod>
        <priority>${job.priority}</priority>
        <changefreq>${job.changefreq}</changefreq>
        <image:image>
                <image:loc>${job.image.replace(/&/g, '&amp;')}</image:loc>
                <image:title>${job.image_title.replace(/&/g, '&amp;')}</image:title>
              </image:image>
      </url>
    `
	})
	.join('')}

  </urlset>`
}

export async function GET() {
	// Fetch Images data dynamically
	const response = await fetch(`${baseApiUrl}/sitemap/images`)
	const data = await response.json()

	// Generate XML sitemap
	const sitemap = generateImagesSiteMap(data)

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml'
		}
	})
}
