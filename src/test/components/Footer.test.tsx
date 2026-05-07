import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

// Mock next/image to avoid SSR issues
vi.mock('next/image', () => ({
  default: (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />
  },
}))

// Mock @vercel/analytics
vi.mock('@vercel/analytics/react', () => ({
  Analytics: () => null,
}))

// Mock logo import
vi.mock('../../assets/logo.svg', () => ({
  default: '/logo.svg',
}))

import { Footer } from '../../components/Footer'

describe('Footer', () => {
  it('renders the footer text', () => {
    render(<Footer />)
    expect(screen.getByText('Built by')).toBeInTheDocument()
  })

  it('renders the author link', () => {
    render(<Footer />)
    const authorLink = screen.getByText('Rafael Zendron')
    expect(authorLink).toBeInTheDocument()
    expect(authorLink.closest('a')).toHaveAttribute('href', 'https://github.com/rafaumeu')
  })

  it('renders the GitHub link', () => {
    render(<Footer />)
    const githubLink = screen.getByText('GitHub')
    expect(githubLink).toBeInTheDocument()
    expect(githubLink.closest('a')).toHaveAttribute('href', 'https://github.com/rafaumeu/ignite-shop')
  })

  it('renders the Portfolio link', () => {
    render(<Footer />)
    const portfolioLink = screen.getByText('Portfolio')
    expect(portfolioLink).toBeInTheDocument()
    expect(portfolioLink.closest('a')).toHaveAttribute('href', 'https://portfoliodev-blush-pi.vercel.app')
  })

  it('renders separator dots', () => {
    render(<Footer />)
    const separators = screen.getAllByText('•')
    expect(separators).toHaveLength(2)
  })

  it('renders links with target _blank and security rel', () => {
    render(<Footer />)
    const links = screen.getAllByRole('link')
    links.forEach(link => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })
})
