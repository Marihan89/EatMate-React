import '../../css/Filter.css'
import type { PageProps } from '../types'
export default function Filter({ page }: PageProps) {
    return (
        <>
            {page === 'Home' ? (
                <div className="searchbar">
                    <i id="searchicon" className="bi-search"></i>
                    <input
                        type="text"
                        id="searchtext"
                        className="searchtext"
                        placeholder="Search recipes ..."
                    />
                    <a>
                        <i className="bi bi-filter-square"></i>
                    </a>
                </div>
            ) : null}
        </>
    )
}
