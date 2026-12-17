import { features } from '../data/features'
import '../../css/features.css'
import type { PageProps } from '../types'
export default function Features({ page }: PageProps) {
    return (
        <>
            {page === 'Home' ? (
                <section id="features">
                    <nav>
                        <ul className="features">
                            {features.map((f) => (
                                <li key={f.id}>
                                    <a>
                                        <i className={`bi ${f.icon}`}></i>
                                        <span>{f.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </section>
            ) : (
                <div></div>
            )}
        </>
    )
}
