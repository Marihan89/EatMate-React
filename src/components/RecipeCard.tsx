import type { Recipe } from '../types'
import '../../css/components.css'
import { useState } from 'react'

type RecipeProp = {
    recipe: Recipe
}

export default function RecipeCard({ recipe }: RecipeProp) {
    const [isfavourite, setIsFavourite] = useState(recipe.isFavourite)
    let ratingClass = 'bi-heart'
    if (recipe.rating >= 2.5 && recipe.rating <= 4.7) {
        ratingClass = 'bi-star-half'
    } else ratingClass = 'bi-star-fill'

    function toggleFavourite() {
        setIsFavourite(!isfavourite)
    }
    return (
        <>
            <article className="recipe-card">
                <div className="recipe-image">
                    <p>{recipe.category}</p>
                    <img src={recipe.img}></img>
                    <button
                        className="favourite-btn"
                        aria-label="Add to favourites"
                        onClick={toggleFavourite}
                    >
                        <i
                            className={`bi ${isfavourite ? 'bi-heart-fill' : 'bi-heart'}`}
                        ></i>
                    </button>
                </div>
                <div>
                    <h3>{recipe.name}</h3>
                    <div className="recipe-details">
                        <div className="details">
                            <i className={`bi ${ratingClass}`}>
                                {recipe.rating}
                            </i>
                            <i className="bi bi-eye">{recipe.hits}</i>
                        </div>
                        <div className="extradetails">
                            <i className="bi bi-clock">{recipe.duration}</i>
                        </div>
                    </div>
                </div>
            </article>
        </>
    )
}
