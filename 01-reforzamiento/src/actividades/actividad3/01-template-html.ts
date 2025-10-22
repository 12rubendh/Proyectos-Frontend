//Fase 1

const nombre = 'Jalil'; 
const curso = '35/T5'; 
// Mensaje que combina variables
const msg1 = `Hola, ${nombre}. Bienvenido al curso ${curso}.`; 

// Mensaje que incluye una expresión (llamada a un método)
const msg2 = `Hoy es ${new Date().toLocaleDateString()}.`; 

console.log(msg1, msg2);



//Fase 2

const a = 7;
const b = 5;

// Una función flecha para determinar si un número es par o impar
const etiqueta = (n: number) => (n % 2 === 0 ? 'par' : 'impar'); 

// Se interpola el resultado de la función y una operación matemática
console.log(`${a} es ${etiqueta(a)}; ${b} es ${etiqueta(b)}; total -> ${a} + ${b} = ${a + b}`); 


//Fase 3 

const ayuda = `
Comandos útiles:
  - npm run dev
  - npm run build
  - npm run preview
`;
// Se usa .trim() para eliminar el espacio en blanco inicial y final
console.log(ayuda.trim());


//Fase 4

export function renderFase4TemplateHtml() { 
  const alumno = { nombre: 'Ana', avance: 85, tema: 'Template Strings' }; 
  const tarjeta = `
    <article class="card">
      <h2>${alumno.nombre}</h2> 
      <p>Tema: <strong>${alumno.tema}</strong></p> 
      <p>Avance: ${alumno.avance}%</p> 
    </article>
  `; 
  return tarjeta; 
}

//Fase 5


const precio = 1234.5; 

// Formateador para moneda mexicana (MXN)
const mxn = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(precio); 

// Formateador para la fecha actual en formato medio
const hoy = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(new Date()); 

console.log(`Total: ${mxn} | Fecha: ${hoy}`); 


//Fase 6


const reporte = {
  curso: 'JS/TS Bases',
  unidad: 1,
  temas: ['Variables', 'Template Strings', 'Funciones'],
  completado: 0.4
}; 

export const templateHtmlReporte = `
  <section>
    <h3>Curso: ${reporte.curso} (Unidad ${reporte.unidad})</h3> 
    <p>Temas: ${reporte.temas.join(', ')}</p> 
    <p>Progreso: ${Math.round(reporte.completado * 100)}%</p>
  </section>
`;