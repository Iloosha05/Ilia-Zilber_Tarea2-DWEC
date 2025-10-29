let rt = ""; //Variable para guardar el resultado
let n = prompt("Introduzca un número entero hasta 3999");
n = parseInt(n);

if (isNaN(n)) {
    alert("Hay que introducir un número válido.");
} else if (n <= 0) {
    alert("Los números romanos no pueden ser ni el cero ni los negativos.");
} else if (n > 3999) {
    alert("Has introducido un valor superior a 3999.");
} else {
    let l = n.toString().length;

    let r = n % 10;                      //Unidades
    let d = parseInt((n % 100) / 10);    //Decenas
    let c = parseInt((n % 1000) / 100);  //Centenas
    let m = parseInt(n / 1000);          //Millares

    function unidades(n){ //Aquí convertimos unidades
        let res = "";
        if(n < 4){
          for(let i=0; i<n; i++){
            res += "I";
          }
        } else if(n == 4){
          res = "IV";
        } else if(n == 5){
          res = "V";
        } else if(n < 9){
          res = "V";
          for(let i=0; i<n-5; i++){
            res += "I";
          }
        } else if(n == 9){
          res = "IX";
        }
        return res;
    }

    function decenas(n){ //Aquí convertimos docenas
        let res = "";
        if(n < 4){
          for(let i=0; i<n; i++){
            res += "X";
          }
        } else if(n == 4){
          res = "XL";
        } else if(n == 5){
          res = "L";
        } else if(n < 9){
          res = "L";
          for(let i=0; i<n-5; i++){
            res += "X";
          }
        } else if(n == 9){
          res = "XC";
        }
        return res;
    }

    function centenas(n){ //Aquí convertimos centenas
        let res = "";
        if(n < 4){
          for(let i=0; i<n; i++){
            res += "C";
          }
        } else if(n == 4){
          res = "CD";
        } else if(n == 5){
          res = "D";
        } else if(n < 9){
          res = "D";
          for(let i=0; i<n-5; i++){
            res += "C";
          }
        } else if(n == 9){
          res = "CM";
        }
        return res;
    }

    function millares(n){ //Aquí convertimos millares
        let res = "";
        for(let i=0; i<n; i++){
          res += "M";
        }
        return res;
    }

      //Contruimos nuestro número completo
    if(l == 1){
        rt = unidades(r);
     }
    else if(l == 2){
        rt = decenas(d) + unidades(r);
    }
    else if(l == 3){
        rt = centenas(c) + decenas(d) + unidades(r);
    }
    else if(l == 4){
        rt = millares(m) + centenas(c) + decenas(d) + unidades(r);
    }

    alert(rt);
}