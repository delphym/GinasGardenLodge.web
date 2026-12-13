import onLight from './on-light.webp?inline'
import onDark from './on-dark.webp?inline'
import styles from './SiteCredit.module.css'

type SiteCreditProps = {
  background?: 'light' | 'dark'
}

export function SiteCredit({ background = 'light' }: SiteCreditProps) {
  return (
    <span className={styles.credit} data-background={background}>
      Website by
      <a href="https://devcheckinnovations.co.nz/" target="_blank" rel="noopener noreferrer">
        <img
          src={background === 'dark' ? onDark : onLight}
          width="128"
          height="50"
          alt="DevCheck Innovations"
          loading="lazy"
        />
      </a>
    </span>
  )
}
