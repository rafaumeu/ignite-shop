import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { CartProvider, useCart, CartItem } from '../../contexts/CartContext'
import { createElement, useContext } from 'react'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key]
    }),
    clear: vi.fn(() => {
      store = {}
    }),
  }
})()
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

function renderWithProvider(ui: React.ReactElement) {
  return render(<CartProvider>{ui}</CartProvider>)
}

// Helper component to test cart context
function CartConsumer() {
  const {
    items,
    addToCart,
    removeFromCart,
    changeItemQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen,
    toggleCart,
    closeCart,
  } = useCart()

  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <span data-testid="total-price">{totalPrice}</span>
      <span data-testid="cart-open">{isCartOpen ? 'open' : 'closed'}</span>
      <span data-testid="item-count">{items.length}</span>
      <button data-testid="add-btn" onClick={() =>
        addToCart({
          id: '1',
          name: 'Test Shirt',
          imageUrl: 'https://example.com/img.jpg',
          price: 7990,
          defaultPriceId: 'price_123',
        })
      }>
        Add
      </button>
      <button data-testid="add-second-btn" onClick={() =>
        addToCart({
          id: '2',
          name: 'Test Shirt 2',
          imageUrl: 'https://example.com/img2.jpg',
          price: 9990,
          defaultPriceId: 'price_456',
        })
      }>
        Add Second
      </button>
      <button data-testid="remove-btn" onClick={() => removeFromCart('1')}>
        Remove
      </button>
      <button data-testid="toggle-btn" onClick={toggleCart}>
        Toggle
      </button>
      <button data-testid="close-btn" onClick={closeCart}>
        Close
      </button>
      <button data-testid="clear-btn" onClick={clearCart}>
        Clear
      </button>
      <button data-testid="qty-btn" onClick={() => changeItemQuantity('1', 3)}>
        Set Qty
      </button>
      <button data-testid="qty-zero-btn" onClick={() => changeItemQuantity('1', 0)}>
        Set Qty Zero
      </button>
      <ul>
        {items.map(item => (
          <li key={item.id} data-testid={`item-${item.id}`}>
            {item.name} x{item.quantity} - {item.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

describe('CartContext', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  it('starts with empty cart', () => {
    renderWithProvider(<CartConsumer />)
    expect(screen.getByTestId('total-items')).toHaveTextContent('0')
    expect(screen.getByTestId('total-price')).toHaveTextContent('0')
    expect(screen.getByTestId('item-count')).toHaveTextContent('0')
    expect(screen.getByTestId('cart-open')).toHaveTextContent('closed')
  })

  it('adds an item to the cart', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    expect(screen.getByTestId('total-items')).toHaveTextContent('1')
    expect(screen.getByTestId('item-count')).toHaveTextContent('1')
    expect(screen.getByTestId('item-1')).toHaveTextContent('Test Shirt x1')
  })

  it('increments quantity when adding same item', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    fireEvent.click(screen.getByTestId('add-btn'))
    expect(screen.getByTestId('total-items')).toHaveTextContent('2')
    expect(screen.getByTestId('item-count')).toHaveTextContent('1')
    expect(screen.getByTestId('item-1')).toHaveTextContent('Test Shirt x2')
  })

  it('removes an item from the cart', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    fireEvent.click(screen.getByTestId('remove-btn'))
    expect(screen.getByTestId('total-items')).toHaveTextContent('0')
    expect(screen.getByTestId('item-count')).toHaveTextContent('0')
  })

  it('calculates total price correctly with multiple items', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    fireEvent.click(screen.getByTestId('add-second-btn'))
    // 7990 + 9990 = 17980
    expect(screen.getByTestId('total-price')).toHaveTextContent('17980')
  })

  it('calculates total price with quantities', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    fireEvent.click(screen.getByTestId('add-btn')) // qty 2
    // 7990 * 2 = 15980
    expect(screen.getByTestId('total-price')).toHaveTextContent('15980')
  })

  it('changes item quantity', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    fireEvent.click(screen.getByTestId('qty-btn'))
    expect(screen.getByTestId('total-items')).toHaveTextContent('3')
    expect(screen.getByTestId('item-1')).toHaveTextContent('Test Shirt x3')
  })

  it('removes item when quantity set to 0', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    expect(screen.getByTestId('item-1')).toBeInTheDocument()
    fireEvent.click(screen.getByTestId('qty-zero-btn'))
    expect(screen.getByTestId('total-items')).toHaveTextContent('0')
    expect(screen.getByTestId('item-count')).toHaveTextContent('0')
  })

  it('clears the entire cart', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    fireEvent.click(screen.getByTestId('add-second-btn'))
    fireEvent.click(screen.getByTestId('clear-btn'))
    expect(screen.getByTestId('total-items')).toHaveTextContent('0')
    expect(screen.getByTestId('item-count')).toHaveTextContent('0')
  })

  it('toggles cart open state', () => {
    renderWithProvider(<CartConsumer />)
    expect(screen.getByTestId('cart-open')).toHaveTextContent('closed')
    fireEvent.click(screen.getByTestId('toggle-btn'))
    expect(screen.getByTestId('cart-open')).toHaveTextContent('open')
    fireEvent.click(screen.getByTestId('toggle-btn'))
    expect(screen.getByTestId('cart-open')).toHaveTextContent('closed')
  })

  it('closes cart', () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('toggle-btn'))
    expect(screen.getByTestId('cart-open')).toHaveTextContent('open')
    fireEvent.click(screen.getByTestId('close-btn'))
    expect(screen.getByTestId('cart-open')).toHaveTextContent('closed')
  })

  it('opens cart when adding an item', () => {
    renderWithProvider(<CartConsumer />)
    expect(screen.getByTestId('cart-open')).toHaveTextContent('closed')
    fireEvent.click(screen.getByTestId('add-btn'))
    expect(screen.getByTestId('cart-open')).toHaveTextContent('open')
  })

  it('persists cart to localStorage', async () => {
    renderWithProvider(<CartConsumer />)
    fireEvent.click(screen.getByTestId('add-btn'))
    // Wait for useEffect to fire
    await waitFor(() => {
      expect(localStorageMock.setItem).toHaveBeenCalled()
    })
  })
})
