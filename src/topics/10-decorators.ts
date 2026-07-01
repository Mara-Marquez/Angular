function classDecorador<T extends{new(... args:any[]):{}}>(
    constructor:any
){
//un constructor de arguemnto
return class extends constructor{
    newProperty='Nuevo';
    hola='override';
}
}
 
//un decorador es una funcion q puedes poner en las clases unsando un @
//TODO es una clase solo varia el decorador q dice si es un servicio una directiva , componente, modulo 
//los decoradores son para librerias pero en general solo se consumen 
@classDecorador
class superClass{
    public myProperty:string='SOY string';

    print(){
        console.log('Hola desde el 10');
    }
}
//imprimiendo la definicion de la class
console.log(superClass);

const insancia=new superClass();
console.log(insancia);