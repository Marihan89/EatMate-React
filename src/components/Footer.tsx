import { footerItems } from '../data/footeritems'
import '../../css/footer.css'
import type { PageProps } from '../types'
export default function Footer({ page }: PageProps) {
    return (
        <>
            {page === 'Form' ? (
                <footer>
                    <img src="../../images/login footer.webp" />
                </footer>
            ) : (
                <footer id="footeritems">
                    <nav>
                        <ul>
                            {footerItems.map((item) => (
                                <li key={item.id}>
                                    <a href={item.link}>
                                        <i className={`bi ${item.icon}`}></i>
                                        <span>{item.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </footer>
            )}
        </>
    )
}
