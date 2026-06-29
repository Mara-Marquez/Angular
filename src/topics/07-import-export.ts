//la idea es solo tener funciones encapsuladas es transformar modulos  
//la idea es importar

import {Product,taxCalculation,TaxCalculationOptions} from './06-function-destructure';
const shoppingCart: Product[]=[
    { description: 'Celular',
    price:100
    },
      { description: 'Iphone',
    price:1000
    },

];

const Opciones: TaxCalculationOptions[]=[
{
    tax:0.15,
    products:shoppingCart
}
];
//const [total, tax] =taxCalculation(Opciones[])

const [total,tx] =taxCalculation({
    products:shoppingCart,
    tax:0.15})

   console.log('tax:',tx);
     console.log('total:',total);
