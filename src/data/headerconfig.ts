type HeaderConfig = {
    logo?: string
    imgSrc?: string
}

export const headerConfig: Record<string, HeaderConfig> = {
    Default: {
        logo: '../../images/new logo.webp'
    },
    Form: {
        imgSrc: '../../images/login header.webp'
    },
    Home: {
        logo: '../../images/new logo.webp',
        imgSrc: '../../images/headerimg.webp'
    }
}
