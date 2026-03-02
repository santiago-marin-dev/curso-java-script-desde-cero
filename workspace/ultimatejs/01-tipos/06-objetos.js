//personaje de tv
let nombre = "masha";
let caricatura = "masha y el oso"
let edad = 4;

let personaje = {
    nombre: "masha",
    caricatura: "masha y el oso",
    edad: 16,
};
console.log(personaje);
console.log(personaje.nombre);
console.log(personaje['caricatura']);

personaje.edad = 13;


let llave ='edad';

personaje[llave] = 16;

delete personaje.caricatura;

console.log(personaje);
