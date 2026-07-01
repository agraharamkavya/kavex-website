import { useEffect } from 'react'

export default function SEO({ title, description }) {
  useEffect(() => {
    document.title = title
      ? `${title} | Kavex Infotech Pvt Ltd`
      : 'Kavex Infotech Pvt Ltd | Digital Solutions Partner'

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription && description) {
      metaDescription.setAttribute('content', description)
    }

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute('content', title ? `${title} | Kavex Infotech` : 'Kavex Infotech Pvt Ltd')
    }

    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription && description) {
      ogDescription.setAttribute('content', description)
    }
  }, [title, description])

  return null
}
