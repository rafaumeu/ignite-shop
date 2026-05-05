import { Head, Html, Main, NextScript } from 'next/document'
import { getCssText } from '../styles'

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="Ignite Shop — Premium developer t-shirts with Stripe-powered checkout. A modern Next.js e-commerce experience." />
        <meta name="author" content="Rafael Zendron" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Ignite Shop — Premium T-shirts | Next.js E-Commerce" />
        <meta property="og:description" content="Premium developer t-shirts with Stripe-powered checkout. Built with Next.js, Stitches, and Keen Slider." />
        <meta property="og:url" content="https://ignite-shop-rafaels-projects-62f31870.vercel.app" />
        <meta property="og:site_name" content="Ignite Shop" />
        <meta property="og:locale" content="pt_BR" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ignite Shop — Premium T-shirts" />
        <meta name="twitter:description" content="Premium developer t-shirts with Stripe-powered checkout." />
        <meta name="twitter:creator" content="@rafaumeu" />

        <link rel="me" href="https://github.com/rafaumeu" />
        <link rel="me" href="https://portfoliodev-blush-pi.vercel.app" />
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet" />
        <style id="stitches" dangerouslySetInnerHTML={{ __html: getCssText() }}/>
        <script defer src="https://cdn.counter.dev/script.js" data-id="22668af5-0bdf-4cae-937b-83f9594dc79e" data-utcoffset="-3"></script>
      </Head>
      <body>
        <Main></Main>
        <NextScript></NextScript>
      </body>
    </Html>
  )
}
