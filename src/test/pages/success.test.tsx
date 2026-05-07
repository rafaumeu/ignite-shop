import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

// Mock next/image
vi.mock('next/image', () => ({
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: any) => {
    return <a href={href} {...props}>{children}</a>
  },
}))

// Mock stripe
vi.mock('../lib/stripe', () => ({
  stripe: {},
}))

import Success from '../../pages/success'

describe('Success page', () => {
  const mockProps = {
    customerName: 'João Silva',
    product: {
      name: 'Camiseta X',
      imageUrl: 'https://example.com/shirt.jpg',
    },
  }

  it('renders success message', () => {
    render(<Success {...mockProps} />)
    expect(screen.getByText('Compra efetuada!')).toBeInTheDocument()
  })

  it('renders customer name', () => {
    render(<Success {...mockProps} />)
    expect(screen.getByText('João Silva')).toBeInTheDocument()
  })

  it('renders product name in the message', () => {
    render(<Success {...mockProps} />)
    expect(screen.getByText('Camiseta X')).toBeInTheDocument()
  })

  it('renders the full confirmation message', () => {
    render(<Success {...mockProps} />)
    expect(screen.getByText(/Uhuul/)).toBeInTheDocument()
    expect(screen.getByText(/já está a caminho da sua casa/)).toBeInTheDocument()
  })

  it('renders product image', () => {
    render(<Success {...mockProps} />)
    const image = screen.getByRole('img')
    expect(image).toHaveAttribute('src', 'https://example.com/shirt.jpg')
    expect(image).toHaveAttribute('alt', 'Camiseta X')
  })

  it('renders link back to catalog', () => {
    render(<Success {...mockProps} />)
    const link = screen.getByText('Voltar ao catálogo')
    expect(link).toBeInTheDocument()
    expect(link.closest('a')).toHaveAttribute('href', '/')
  })
})
