import { Brand } from './Brand'
import { email } from '../data/contact'
export function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-6">
      <Brand />
      <span>Tautu Village, Aitutaki, Cook Islands</span>
      <a href="tel:+68231058">+682 31 058</a>
      <a href={'mailto:' + email}>{email}</a>
    </footer>
  )
}
