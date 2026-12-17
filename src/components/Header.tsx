import '../../css/header.css'
import { headerConfig } from '../data/headerconfig'
import TopHeader from '../components/TopHeader'
import type { PageProps } from '../types'

export default function Header({ page }: PageProps) {
    const config = headerConfig[page]
    const drawHeader = () => {
        switch (page) {
            case 'Default':
                return (
                    <header className="header">
                        <TopHeader page="Default" />
                    </header>
                )
            case 'Form':
                return (
                    <header className="header">
                        <img src={config.imgSrc}></img>
                    </header>
                )
            case 'Home':
                return (
                    <header className="header">
                        <TopHeader page="Default" />
                        <div className="heroheader">
                            <img src={config.imgSrc}></img>
                        </div>
                    </header>
                )
            default:
                return null
        }
    }
    return <>{drawHeader()}</>
}
