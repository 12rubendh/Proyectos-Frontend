import { Heroes, Owner } from "./heroes.data";

import type {Hero} from "./heroes.data";

export const getHeroByID = (id: number): Hero | undefined => {
    return Heroes.find(Heroes => Heroes.id === id);
}
export const getHeroByOwner = (owner: Owner): Hero[] => {
    return Heroes.filter(Heroes => Heroes.owner === owner);
}