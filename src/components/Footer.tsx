import { styled } from '../styles'

const FooterWrapper = styled('footer', {
  width: '100%',
  borderTop: '1px solid $gray800',
  padding: '2rem 0',
  marginTop: 'auto',
})

const FooterContent = styled('div', {
  maxWidth: 1180,
  margin: '0 auto',
  padding: '0 1.5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  flexWrap: 'wrap',
})

const FooterText = styled('span', {
  fontSize: '0.875rem',
  color: '$gray300',
  lineHeight: 1.5,
})

const FooterLink = styled('a', {
  fontSize: '0.875rem',
  color: '$green300',
  textDecoration: 'none',
  fontWeight: 700,
  transition: 'opacity 0.2s',
  '&:hover': {
    opacity: 0.8,
  },
})

const Separator = styled('span', {
  color: '$gray800',
  margin: '0 0.25rem',
})

export function Footer() {
  return (
    <FooterWrapper>
      <FooterContent>
        <FooterText>Built by</FooterText>
        <FooterLink
          href="https://github.com/rafaumeu"
          target="_blank"
          rel="noopener noreferrer"
        >
          Rafael Zendron
        </FooterLink>
        <Separator>•</Separator>
        <FooterLink
          href="https://github.com/rafaumeu/ignite-shop"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </FooterLink>
        <Separator>•</Separator>
        <FooterLink
          href="https://portfoliodev-blush-pi.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Portfolio
        </FooterLink>
      </FooterContent>
    </FooterWrapper>
  )
}
