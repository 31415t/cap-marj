import { Head } from 'vite-react-ssg'

export interface PageMetaProps {
  title: string
  description: string
  path: string
  image?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  noIndex?: boolean
}

const fallbackImage = '/images/equipe/capmarjlogo.webp'

export function PageMeta({
  title,
  description,
  path,
  image = fallbackImage,
  jsonLd,
  noIndex = false,
}: PageMetaProps) {
  const configuredUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '')
  const url = configuredUrl ? `${configuredUrl}${path}` : path
  const imageUrl = configuredUrl
    ? `${configuredUrl}${image}`
    : image

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {configuredUrl && <link rel="canonical" href={url} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_HT" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Head>
  )
}
