let user = {
    id: 1,
    name:'pangolin',
    age: 25,
};

for (let propiedad in user) {
    console.log(propiedad, user[propiedad]);


}

let animales = ['perra', 'cerda', 'gorda'];
for (let indice in animales){

    console.log(indice, animales[indice]);
}