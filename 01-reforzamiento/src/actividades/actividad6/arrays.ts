// 1. Define el array
const myArray:number[] = [1, 2, 3, 4, 5];

// 2. Imprime el array
for(const myNumber of myArray) {
    console.log(myNumber, 'Algo de texto' );
}

// 3. Agregar datos al final del array
myArray.push(6);
myArray.push(7);

// 4. Imprime el array
console.log(myArray);

// 5. Crear nuevo array usando spread
const myArray2 = [...myArray];

console.log({myArray, myArray2});

// 6. Agregar nuevos datos al myArray2
myArray2.push(8);
myArray2.push(9);
myArray2.push(10);

console.log({myArray, myArray2});

// 7. Declaración y tipado básico

// 1A) Dos formas equivalentes de tipar arreglos:
const numbersA: number[] = [1, 2, 3];
const numbersB: Array<number> = [1, 2, 3];

// 2A) Arreglo de strings y mixtos con unión (opcional):
const tags: string[] = ['frontend', 'tupescript', 'javascript'];
const mixed: (number | string)[] = [1, 'dos', 3];

// - Evita any: tipa siempre el arreglo
console.log(numbersA, numbersB, tags, mixed);


// 8. Patrón inmutable: crea NUEVOS arreglos

const base: ReadonlyArray<number> = [10, 20, 25, 40, 50, 5, 30];

// toSorted requiere target moderno; usa copia + sort para asegurar compatibilidad
const sortedCopy = [...base].sort((a, b) => a - b); // Ascendente
const addedCopy = [...base, 40]; // Agrega al final
const filtered = base.filter(n => n > 25); // Filtra mayores a 25

// Imprime los resultados
console.log('base: ', base,
            'sortedCopy: ', sortedCopy,
            'addedCopy: ', addedCopy,
            'filtered: ', filtered
)