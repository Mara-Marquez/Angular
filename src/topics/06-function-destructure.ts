//destructuracion de funciones/argumentos
 export interface  Product{
  description:string,
  price:number  
}
 export interface TaxCalculationOptions{
    tax:number,
    products:Product[];
}

const phone: Product={
    description:'Samsumg Galaxy 78H',
    price:5
}
const tablet: Product={
    description:'Opio 99px',
    price:5
}

const shoppingCart=[phone,tablet];
const taxi=0.15;


 export function taxCalculation(options:TaxCalculationOptions):number[]{//[number,number]
//function taxCalculation({tax, products}:TaxCalculationOptions):number[]{//[number,number]
let total=0;
//des
let{products, tax}=options//bien


products.forEach(product=>{
    total+=product.price;
})
//otra manera
//options.products.forEach(({price})=>{
 //   total+=price;
//})
//
    return  [total, total*tax]
}


const [total,tx] =taxCalculation({
    products:shoppingCart,
    tax:taxi
});
//console.log('Total',total, 'Tax', tx)
export{};
//aplicar en loa rgumentos de la funcion, dentro y en el resultado 