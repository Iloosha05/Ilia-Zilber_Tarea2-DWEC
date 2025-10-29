let n = 0; //Varible, donde vamos a guardar el valor introducido del usuario
    let contPos = 0; //Contador de los números positivos
    let contNeg = 0; //Contador de los nùmeros negativos
    do{
        n = parseInt(prompt("Introduzca cualquier número entero, para terminar, introduzca un cero: "));
        if(n > 0){
            contPos ++;
        }
        else if(n < 0){
            contNeg ++;
        }else{
            break;
        }

    }while(n != 0);
alert('Números negativos: ' + contNeg + ' | Números positivos: ' + contPos);