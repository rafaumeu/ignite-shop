     1|import { Head, Html, Main, NextScript } from 'next/document'
     2|import { getCssText } from '../styles'
     3|
     4|export default function Document() {
     5|  return (
     6|    <Html>
     7|      <Head>
        <link rel="me" href="https://github.com/rafaumeu" />
        <link rel="me" href="https://portfoliodev-blush-pi.vercel.app" />
        <meta name="author" content="Rafael Zendron" />
     8|        <link rel="preconnect" href="https://fonts.googleapis.com"/>
     9|        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
    10|        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet" />
    11|        <style id="stitches" dangerouslySetInnerHTML={{ __html: getCssText() }}/>
    12|        <script defer src="https://cdn.counter.dev/script.js" data-id="22668af5-0bdf-4cae-937b-83f9594dc79e" data-utcoffset="-3"></script>
    13|      </Head>
    14|      <body>
    15|        <Main></Main>
    16|        <NextScript></NextScript>
    17|      </body>
    18|    </Html>
    19|  )
    20|}