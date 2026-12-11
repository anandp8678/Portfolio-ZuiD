import { profile } from '../data/content.js'
import { IconArrowUp } from './Icons.jsx'

export default function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} {profile.name}. Built with intention.</span>
      <a href="#home" className="to-top">
        Back to top
        <IconArrowUp />
      </a>
    </footer>
  )
}
