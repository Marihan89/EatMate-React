import type { FooterItem } from '../types'
export const footerItems: FooterItem[] = [
    {
        id: 1,
        link: '/',
        label: 'Home',
        icon: 'bi-house-door',
        activeIcon: 'bi-house-door-fill'
    },
    {
        id: 2,
        link: '/Planning',
        label: 'Plan',
        icon: 'bi-calendar-week',
        activeIcon: ' bi-calendar-week-fill'
    },
    {
        id: 3,
        link: '/Recipes',
        label: 'Recipes',
        icon: ' bi-file-text',
        activeIcon: ' bi-file-text-fill'
    },
    {
        id: 4,
        link: '',
        label: 'Cart',
        icon: 'bi-bag',
        activeIcon: 'bi-bag-fill'
    },
    {
        id: 5,
        link: '',
        label: 'Profile',
        icon: ' bi-person',
        activeIcon: 'bi-person-fill'
    }
]
