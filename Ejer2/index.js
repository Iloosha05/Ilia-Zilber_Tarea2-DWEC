let i = 2; //Es el número que vamos a tratar a dividir, para entender, si sea un número primo o no, lo iniciamos con un 2, porque 0 y 1 no nos valen  
    let output = ""; //Iniciamos output por defecto
    let n = parseInt(prompt("Introduzca, cuantos números primos quiere ver: "));

    for(let k = 0; k < n; ){ //bucle principal, con un contador k
        let r = true;
        for(let j = 2; j < i; j++){ //bucle anidado con un divisor j
            if(i % j == 0){
                r = false; //La respuesta va a ser falsa, si el dividendo puede ser dividido entre el divisor j, que significa, que el número no es primo
                break; //No hace falta continuar, porque ya sabemos, que el numero no es primo, salimos del bucle anidado   
            }
        }
        if(r){ //Si respuesta se vuelve verdadera, incrementamos nuestro contador y añadimos el número primo a la respuesta
            output += " ";
            output += i;
            k ++;
        }

        i++; //Incrementamos el dividiendo
    }
alert(output);