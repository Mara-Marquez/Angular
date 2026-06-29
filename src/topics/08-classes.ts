 export class Person{
    //es mas comun no definir nada en la parte de arriba y dejarlo en el constructor
    // public name:string;
    // private address:string;
//Constructor  es un metodo especial en las clases 1 metodo para crear la instancias de las clases
//se pueden pedir argumentos para crearlas o se asignan solas 
constructor( 
    //aca crea propiedades y se les asigna
    public name:string,
    private address:string ='No Adress'

){
    // this.name=name;
    // this.address=address;
}
}
//esto tien q ver con la inyeccion de depedencias se realiza en constructor y se inyecta en la instancia de la misma clase 


const ironman =new Person('Ironman',);
console.log('las propiedades privadas solo saldran errores en vs pero como se compila como js pues si se carga en la pag',ironman.address);
console.log('pero las publicas si se pueden',ironman.name);

//Herencia expandir funcionalidad hay q facilitar la composocion

export class Hero extends Person{
  
    constructor(
        public  alterEgo:string,
        public age:number,
        public realName:string,

    ){
        super(realName,'NuevaYork')
    }//al extender una clase debemps de llamar la palabra super() funcion para llamar el constructor del padre
}

const hulk=new Hero('Hulk',32,'Banner');
console.log(hulk);

//Priorizar la composicion sobre herenacia se vuelve dificil de manejar


export class Hero2 {
  
    public person:Person;
    constructor(
        public  alterEgo:string,
        public age:number,
        public realName:string,

    ){
       this.person=new Person(realName);
    }//al extender una clase debemps de llamar la palabra super() funcion para llamar el constructor del padre
    //lo malo es q lo tenemos adentro osea esta clse se puede ver afectada por la clase persona 
}

const thor=new Hero2('Thor',27,'ThorOdin');
console.log(thor);
  //lo malo es q lo tenemos adentro osea esta clse se puede ver afectada por la clase persona 


  export class Hero3 {
  
    constructor(
        public  alterEgo:string,
        public age:number,
        public realName:string,
        public person: Person,

    ){
       this.person=new Person(realName);
    }//al extender una clase debemps de llamar la palabra super() funcion para llamar el constructor del padre
    //lo malo es q lo tenemos adentro osea esta clse se puede ver afectada por la clase persona 
}

  const tony =new Person('Tony Stark','NewYork');
  
  const ironman2 =new Hero3('Tony Stark',45,'NewYork',tony);
  console.log(ironman2);