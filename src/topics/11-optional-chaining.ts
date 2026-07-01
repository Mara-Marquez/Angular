//Encadenamiento opcional
//
 export interface Passenger{
    name: string;
    children?:string[];
 }

 const passenger1:Passenger={
    name:"mara",

 }
  const passenger2:Passenger={
    name:"melisa",
    children:['nat','jose']

    
 }
 //el optional changing es para un volos
 const printCh=(passenger:Passenger)=>{
    const howManyChildren=passenger.children?.length || 0;
 
    console.log(passenger.name,' tiene ',howManyChildren,' hijos')
 }
 printCh(passenger2)
  printCh(passenger1)


 // Pero digamos q tenemos una donde de ahuevo vamos a tener un numero nos sale el error de TyperErrot
const ChildNum=(passenger:Passenger):number=>{
     
  //  const howManyChildren=passenger.children!.length ;
 //el ! es para decir  qes not null assertion operator es para decirle a typescript q nunca va a tener un objeto undefined
    console.log(passenger.name,' tiene ',howManyChildren,' hijos')
    return howManyChildren;
 }
 ChildNum(passenger1);