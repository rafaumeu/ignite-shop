import { AppProps } from 'next/app'
import Head from 'next/head'
import { globalStyles } from '../styles/global'
import logoImg from '../assets/logo.svg'
import { Container, Header, CartButton, CartItemCount, MainContent } from '../styles/pages/app'
import Image from 'next/image'
import { CartProvider, useCart } from '../contexts/CartContext'
import { CartSidebar } from '../components/CartSidebar'
import { Footer } from '../components/Footer'
import { Analytics } from '@vercel/analytics/react'

globalStyles()

function HeaderContent() {
  const { toggleCart, totalItems } = useCart()

  return (
    <Header>
      <Image src={logoImg} alt="" />
      <CartButton onClick={toggleCart}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 6H21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {totalItems > 0 && <CartItemCount>{totalItems}</CartItemCount>}
      </CartButton>
    </Header>
  )
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <Head>
        <title>Ignite Shop — Premium T-shirts | Next.js E-Commerce</title>
      </Head>
      <Container>
        <HeaderContent />
        <MainContent>
          <Component {...pageProps} />
        </MainContent>
        <Footer />
      </Container>
      <CartSidebar />
      <Analytics />
    </CartProvider>
  )
}
