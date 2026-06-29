    //any le quita cualquier restriccion q le ponga ts
    //como le hacemos para saber q tipo de dato q es Usamos los genericos T
    //lpueden especificarme de ese tipo de dato el argumento el mismo y se devuelve ese tipo de dato 
    export function whatsMyType<T>(argument:T):T{
        return argument;
    }

   const amIString=whatsMyType<string>('HOLA soy un string');
    const amINumber=whatsMyType<number>(42);
     const amIarray=whatsMyType<number[]>([1,2,4]);
    //si lo quiero usar como string no va a haber ayuda del inteligence aun q si lo pueda poner de memoria las funciones tipocas de cada tipo de dato
    console.log(amIString.split(' '));
    console.log(amINumber.valueOf());
    console.log(amIarray.join('-'));