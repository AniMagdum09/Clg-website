import { Helmet } from 'react-helmet-async'
import { COLLEGE_INFO } from '@data/constants'

const defaultMeta = {
  title: COLLEGE_INFO.name,
  description: COLLEGE_INFO.description,
  image: 'https://witsolapur.org/og-image.jpg',
  url: 'https://witsolapur.org/',
  type: 'website'
}

export const SEO = ({
  title,
  description,
  image,
  url,
  type = 'website',
  noIndex = false,
  noFollow = false,
  structuredData
}) => {
  const pageTitle = title ? `${title} | ${COLLEGE_INFO.name}` : defaultMeta.title
  const pageDescription = description || defaultMeta.description
  const pageImage = image || defaultMeta.image
  const pageUrl = url || defaultMeta.url
  const pageType = type

  const jsonLd = structuredData ? {
    '@context': 'https://schema.org',
    ...structuredData
  } : {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
    image: pageImage,
    publisher: {
      '@type': 'Organization',
      name: COLLEGE_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: 'https://witsolapur.org/logo.png'
      }
    }
  }

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#1e3a8a" />

      {noIndex && <meta name="robots" content="noindex" />}
      {noFollow && <meta name="robots" content="nofollow" />}
      {noIndex && noFollow && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content={pageType} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:site_name" content={COLLEGE_INFO.name} />

      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={pageUrl} />
      <meta property="twitter:title" content={pageTitle} />
      <meta property="twitter:description" content={pageDescription} />
      <meta property="twitter:image" content={pageImage} />

      <link rel="canonical" href={pageUrl} />

      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  )
}

export const CourseSchema = (course) => ({
  '@type': 'Course',
  name: course.name,
  description: course.description,
  provider: {
    '@type': 'CollegeOrUniversity',
    name: COLLEGE_INFO.name,
    sameAs: 'https://witsolapur.org'
  },
  offers: {
    '@type': 'Offer',
    category: course.level,
    availability: 'https://schema.org/InStock'
  },
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'Full-time',
    coursePrerequisites: course.eligibility,
    startDate: '2024-08-01',
    endDate: '2028-05-31'
  }
})

export const EventSchema = (event) => ({
  '@type': 'Event',
  name: event.title,
  description: event.description,
  startDate: event.date,
  endDate: event.endDate || event.date,
  eventStatus: event.status === 'upcoming' ? 'https://schema.org/EventScheduled' : 'https://schema.org/EventCompleted',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: event.venue,
    address: {
      '@type': 'PostalAddress',
      streetAddress: COLLEGE_INFO.address.street,
      addressLocality: COLLEGE_INFO.address.city,
      addressRegion: COLLEGE_INFO.address.state,
      postalCode: COLLEGE_INFO.address.pincode,
      addressCountry: COLLEGE_INFO.address.country
    }
  },
  organizer: {
    '@type': 'Organization',
    name: COLLEGE_INFO.name,
    url: 'https://witsolapur.org'
  },
  offers: {
    '@type': 'Offer',
    url: event.registrationLink,
    price: '0',
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock'
  }
})

export const OrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'CollegeOrUniversity',
  name: COLLEGE_INFO.name,
  alternateName: COLLEGE_INFO.shortName,
  url: 'https://witsolapur.org',
  logo: 'https://witsolapur.org/logo.png',
  image: 'https://witsolapur.org/campus-hero.jpg',
  description: COLLEGE_INFO.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COLLEGE_INFO.address.street,
    addressLocality: COLLEGE_INFO.address.city,
    addressRegion: COLLEGE_INFO.address.state,
    postalCode: COLLEGE_INFO.address.pincode,
    addressCountry: COLLEGE_INFO.address.country
  },
  telephone: COLLEGE_INFO.contact.phone[0],
  email: COLLEGE_INFO.contact.email,
  foundingDate: '1983',
  affiliation: 'Punyashlok Ahilyadevi Holkar Solapur University',
  accreditation: ['NAAC A+', 'NBA', 'AICTE'],
  sameAs: [
    COLLEGE_INFO.social.facebook,
    COLLEGE_INFO.social.instagram,
    COLLEGE_INFO.social.linkedin,
    COLLEGE_INFO.social.youtube,
    COLLEGE_INFO.social.twitter
  ]
})