import type { Recipe } from '../types'
export const recipes: Recipe[] = [
    {
        id: 1,
        name: 'Chicken Curry',
        img: '../../images/dishes/curry.webp',
        duration: 35,
        category: 'Chicken',
        source: 'EatMate',
        isFavourite: true,
        rating: 4.8,
        hits: 1250
    },
    {
        id: 2,
        name: 'Grilled Salmon',
        img: '/images/recipes/grilled-salmon.jpg',
        duration: 25,
        category: 'Seafood',
        source: 'External',
        externalurl: 'https://example.com/grilled-salmon',
        isFavourite: false,
        rating: 4.7,
        hits: 980
    },
    {
        id: 3,
        name: 'Beef Stir Fry',
        img: '/images/recipes/beef-stir-fry.jpg',
        duration: 20,
        category: 'Beef',
        source: 'EatMate',
        isFavourite: false,
        rating: 4.5,
        hits: 760
    },
    {
        id: 4,
        name: 'Vegan Buddha Bowl',
        img: '../../images/dishes/vegan.webp',
        duration: 30,
        category: 'Vegan',
        source: 'External',
        externalurl: 'https://example.com/vegan-bowl',
        isFavourite: true,
        rating: 4.9,
        hits: 1450
    },
    {
        id: 5,
        name: 'Creamy Mushroom Pasta',
        img: '/images/recipes/mushroom-pasta.jpg',
        duration: 25,
        category: 'Pasta',
        source: 'EatMate',
        isFavourite: false,
        rating: 4.6,
        hits: 890
    },
    {
        id: 6,
        name: 'Greek Salad',
        img: '/images/recipes/greek-salad.jpg',
        duration: 15,
        category: 'Vegetarian',
        source: 'EatMate',
        isFavourite: false,
        rating: 4.4,
        hits: 620
    },
    {
        id: 7,
        name: 'Garlic Butter Shrimp',
        img: '../../images/dishes/fish.webp',
        duration: 20,
        category: 'Seafood',
        source: 'External',
        externalurl: 'https://example.com/garlic-shrimp',
        isFavourite: false,
        rating: 4.7,
        hits: 1100
    },
    {
        id: 8,
        name: 'Chocolate Brownies',
        img: '../../images/dishes/Spider-Web-Brownies.jpg',
        duration: 40,
        category: 'Desserts',
        source: 'EatMate',
        isFavourite: true,
        rating: 4.9,
        hits: 1680
    }
]
