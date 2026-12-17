import Filter from './Filter'
import Features from './Features'
import Recipes from './Recipes'
import { recipes } from '../data/recipes'
import type { PageProps } from '../types'

export default function Content({ page }: PageProps) {
    return (
        <>
            <Filter page="Home" />
            <Features page="Home" />
            <Recipes recipes={recipes} />
        </>
    )
}
