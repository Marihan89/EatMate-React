export interface FooterItem {
    id: number
    link: string
    label: string
    icon: string
    activeIcon: string
}

export interface feature {
    id: number
    label: string
    icon: string
}

export type PageProps = {
    page: Page
}

export type Page = 'Default' | 'Form' | 'Home'
export type Category =
    | 'Beef'
    | 'Chicken'
    | 'Vegan'
    | 'Seafood'
    | 'Pasta'
    | 'Salads'
    | 'Soups'
    | 'Snacks'
    | 'Desserts'
    | 'Vegetarian'

export type RecipeSource = 'External' | 'Favourites' | 'EatMate'
export interface Recipe {
    id: number
    name: string
    img: string
    duration: number
    category: Category
    source: RecipeSource
    externalurl?: string
    isFavourite: boolean
    rating: number
    hits: number
}
