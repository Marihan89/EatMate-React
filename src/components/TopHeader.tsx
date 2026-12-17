import { headerConfig } from '../data/headerconfig'
import '../../css/header.css'
import type { PageProps } from '../types'

export default function TopHeader({ page }: PageProps) {
    const config = headerConfig[page]
    return (
        <div className="topheader">
            <a>
                <img src={config.logo}></img>
            </a>
            <button
                id="menuicon"
                type="button"
                aria-label="open Navigation Menu"
                aria-expanded="false"
                aria-controls="mobile-menu-items"
            >
                <img src="images/menu.svg" id="menu" alt="" />
            </button>
            <nav id="mobile-menu-items" aria-label="Mobile navigation" hidden>
                <ul>
                    <li>
                        <a href="/">Home</a>
                    </li>
                    <li>
                        <a href="/about">About</a>
                    </li>
                    <li>
                        <a href="/contact">Contact</a>
                    </li>
                </ul>
            </nav>
        </div>
    )
}
