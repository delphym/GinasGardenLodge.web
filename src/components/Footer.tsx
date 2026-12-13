import { useRef } from 'react'
import { GoToTop } from './GoToTop'
import { Brand } from './Brand'
import { SiteCredit } from './SiteCredit/SiteCredit'
import { email } from '../data/contact'

type FooterProps = { lagoon: boolean; showNavigation: boolean }

export function Footer({ lagoon, showNavigation }: FooterProps) {
  const emailLink = useRef<HTMLAnchorElement>(null)
  return (
    <footer>
      <div className="footer-contacts flex flex-wrap items-center justify-between gap-6">
        <Brand />
        <span>Tautu Village, Aitutaki, Cook Islands</span>
        <a href="tel:+68231058">+682 31 058</a>
        <a ref={emailLink} href={'mailto:' + email}>
          {email}
        </a>
      </div>
      <div className="footer-credits">
        <small>
          © {new Date().getFullYear()} Gina's Garden Lodges. All rights
          reserved.
        </small>
        <SiteCredit background={lagoon ? 'dark' : 'light'} />
      </div>
      {showNavigation && <GoToTop anchor={emailLink} />}
    </footer>
  )
}
