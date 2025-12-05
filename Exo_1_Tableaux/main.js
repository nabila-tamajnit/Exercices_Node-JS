//? Panier de produits :
console.log('=> Panier de produits :');

let products = [
    {
        id: 1,
        name: 'Tomates',
        category: 'Légumes',
        price: 1,
        quantity: 5,
    },
    {
        id: 2,
        name: 'Poivrons',
        category: 'Légumes',
        price: 1,
        quantity: 2,
    },
    {
        id: 3,
        name: 'Ravier de fraises',
        category: 'Fruits',
        price: 5,
        quantity: 2,
    },
    {
        id: 4,
        name: 'Grappe de bananes',
        category: 'Fruits',
        price: 3,
        quantity: 1,
    }
];
console.log(products);


//? Ajoutez un produit dans le panier :
console.log('=> Ajoutez un produit dans le panier :');

let productToAdd = {
    id : 5,
    name : 'Lait de Soja',
    category : 'Produits laitiers',
    price : 3,
    quantity : 1
};

console.log(productToAdd);

products.push( productToAdd );
console.log(products);


//? Parcourez le panier :
console.log('=> Parcourez le panier :');

products.forEach((product) => {
    console.log(product);
})


//? Trouvez le produit de l'id :
console.log('=> Le produit avec l\'id 2 :');

let product2 = products.find((product) => product.id === 2);

if (!product2) {
    console.log(' Il n\'y a pas de produit avec cet id');
 
}
else {
    console.log(product2.name);
}

//? Trouvez tous les produits de la catégorie :
console.log('=> Les produits de la catégorie Fruits :');

let productsFruits = products.filter((product) => product.category === 'Fruits');
console.log(productsFruits);


//? Trouvez s'il y a au moins un produit :
console.log('=> Trouvez s\'il y a au moins un produit :');

let productSoja = products.some((product) => product.name.includes('Soja'));
console.log(productSoja);


//? Modifiez les produits :
console.log('=> Ajout du prix total :');

products = products.map((product) => {
    return { // Return si accolade car la fonction n'est pas lancé comme quand y a pas
        ...product,
        totalPrice : product.price * product.quantity
    }
})
console.log(products);


//? Calculer le total du panier :
console.log('=> Calculer le total du panier et offrir la grappe de Bananes:');

//simple:
// let total = 0;
// products.forEach(product => {
//      total += product.totalPrice;
// })

// Nvl methode
let total = products.reduce((total, product) => total + product.totalPrice, 0);
console.log(total);
