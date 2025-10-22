export interface Hero {
    id: number;
    name: string;
    owner: Owner;
}

//type Owner = 'DC' | 'marvel';
export enum Owner {
    DC = 'DC',
    Marvel = 'Marvel' 
}
export const Heroes: Hero[] = 
[
    {
        id: 1,
        name: 'batman',
        owner: Owner.DC,
    },
    {
        id: 2,
        name: 'spiderman',
        owner: Owner.Marvel,
    
    },
    {
        id: 2,
        name: 'superman',
        owner: Owner.DC,
    },
    {
        id: 4,
        name: 'flash',
        owner: Owner.DC,
    },
    {
        id: 5,
        name: 'wolwerine',
        owner: Owner.Marvel,
    },
    {
        id: 6,
        name: 'ironman',
        owner: Owner.Marvel,
    }
    
]