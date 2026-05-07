import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { CartProvider, useCart } from '../../contexts/CartContext'
import { createElement } from 'react'

// Mock next/image
vi.mock('next/image', () => ({
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Mock axios
vi.mock('axios', () => ({
  default: {
    post: vi.fn(() => Promise.resolve({ data: { checkoutUrl: 'https://checkout.stripe.com/test' } })),
  },
}))

// Mock window.alert
const alertMock = vi.fn()
window.alert = alertMock

// Mock window.location
const originalLocation = window.location
delete (window as any).location
window.location = { ...originalLocation, href: '' } as Location

import { CartSidebar } from '../../components/CartSidebar'

function renderWithProvider(ui: React.ReactElement) {
  return render(<CartProvider>{ui}</CartProvider>)
}

// Helper: component that adds items and opens cart
function CartTestWrapper() {
  const { addToCart, toggleCart } = useCart()
  return (
    <div>
      <button
        data-testid="add-item"
        onClick={() => {
          addToCart({
            id: '1',
            name: 'Camiseta Test',
            imageUrl: 'https://example.com/shirt.jpg',
            price: 7990,
            defaultPriceId: 'price_abc',
          })
        }}
      >
        Add Item
      </button>
      <button data-testid="open-cart" onClick={toggleCart}>
        Open Cart
      </button>
      <CartSidebar />
    </div>
  )
}

describe('CartSidebar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('returns null when cart is closed', () => {
    const { container } = renderWithProvider(<CartSidebar />)
    // Should render nothing visible (just the CartProvider wrapper)
    expect(container.querySelector('aside')).toBeNull()
  })

  it('renders cart when open with empty message', () => {
    renderWithProvider(
      <CartTestWrapper />
    )
    // Open the cart
    fireEvent.click(screen.getByTestId('open-cart'))
    expect(screen.getByText('Sacola de compras')).toBeInTheDocument()
    expect(screen.getByText('Sua sacola está vazia')).toBeInTheDocument()
  })

  it('shows items in the cart', () => {
    renderWithProvider(<CartTestWrapper />)
    // Add item (this also opens cart)
    fireEvent.click(screen.getByTestId('add-item'))
    expect(screen.getByText('Camiseta Test')).toBeInTheDocument()
    // Price appears in item details and in total summary
    const prices = screen.getAllByText('R$ 79,90')
    expect(prices.length).toBeGreaterThanOrEqual(1)
  })

  it('shows quantity controls for items', () => {
    renderWithProvider(<CartTestWrapper />)
    fireEvent.click(screen.getByTestId('add-item'))
    const buttons = screen.getAllByText(/\+|-/)
    expect(buttons.length).toBeGreaterThanOrEqual(2)
  })

  it('shows checkout button when items exist', () => {
    renderWithProvider(<CartTestWrapper />)
    fireEvent.click(screen.getByTestId('add-item'))
    expect(screen.getByText('Finalizar compra')).toBeInTheDocument()
  })

  it('shows total items count', () => {
    renderWithProvider(<CartTestWrapper />)
    fireEvent.click(screen.getByTestId('add-item'))
    expect(screen.getByText(/1 item/)).toBeInTheDocument()
  })

  it('shows "itens" for multiple items', () => {
    renderWithProvider(<CartTestWrapper />)
    fireEvent.click(screen.getByTestId('add-item'))
    fireEvent.click(screen.getByTestId('add-item'))
    // quantity is now 2
    expect(screen.getByText(/2 itens/)).toBeInTheDocument()
  })
})
