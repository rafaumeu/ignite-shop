import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock next/image
vi.mock('next/image', () => ({
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Mock stripe
vi.mock('../../lib/stripe', () => ({
  stripe: {},
}))

// Mock CartContext
const mockAddToCart = vi.fn()
vi.mock('../../contexts/CartContext', () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
    isCartOpen: false,
  }),
  CartProvider: ({ children }: any) => <>{children}</>,
}))

import Product from '../../pages/product/[id]'

const mockProduct = {
  id: 'prod_1',
  name: 'Camiseta Premium',
  imageUrl: 'https://example.com/shirt.jpg',
  price: 'R$ 129,90',
  description: 'Uma camiseta premium de alta qualidade',
  defaultPriceId: 'price_abc123',
  unitAmount: 12990,
}

describe('Product page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders product name', () => {
    render(<Product product={mockProduct} />)
    expect(screen.getByText('Camiseta Premium')).toBeInTheDocument()
  })

  it('renders product price', () => {
    render(<Product product={mockProduct} />)
    expect(screen.getByText('R$ 129,90')).toBeInTheDocument()
  })

  it('renders product description', () => {
    render(<Product product={mockProduct} />)
    expect(screen.getByText('Uma camiseta premium de alta qualidade')).toBeInTheDocument()
  })

  it('renders product image', () => {
    render(<Product product={mockProduct} />)
    // alt="" means the img has role="presentation", not "img"
    const image = document.querySelector('img') as HTMLImageElement
    expect(image).toBeTruthy()
    expect(image).toHaveAttribute('src', 'https://example.com/shirt.jpg')
  })

  it('renders add to cart button', () => {
    render(<Product product={mockProduct} />)
    expect(screen.getByText('Colocar na sacola')).toBeInTheDocument()
  })

  it('calls addToCart when button is clicked', () => {
    render(<Product product={mockProduct} />)
    const button = screen.getByText('Colocar na sacola')
    fireEvent.click(button)
    expect(mockAddToCart).toHaveBeenCalledWith({
      id: 'prod_1',
      name: 'Camiseta Premium',
      imageUrl: 'https://example.com/shirt.jpg',
      price: 12990,
      defaultPriceId: 'price_abc123',
    })
  })

  it('calls addToCart exactly once per click', () => {
    render(<Product product={mockProduct} />)
    fireEvent.click(screen.getByText('Colocar na sacola'))
    expect(mockAddToCart).toHaveBeenCalledTimes(1)
  })
})
