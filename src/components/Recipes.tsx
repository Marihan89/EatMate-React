import type { Recipe } from '../types'
import RecipeCard from './RecipeCard'
import '../../css/recipes.css'

type RecipesProps = {
    recipes: Recipe[]
}
export default function Recipes({ recipes }: RecipesProps) {
    const topRecipes = [...recipes].sort((a, b) => b.hits - a.hits).slice(0, 4)
    return (
        <>
            <section className="gallery">
                <h2>Popular Recipes</h2>
                <div className="gallery-items ">
                    {topRecipes.map((r) => (
                        <RecipeCard key={r.id} recipe={r} />
                    ))}
                </div>
            </section>
        </>
    )
}
