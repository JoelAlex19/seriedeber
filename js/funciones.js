function mostrarDatos(event) {
    event.preventDefault();
    var inicio = parseInt(document.getElementById("inicio").value);
    var fin = parseInt(document.getElementById("fin").value);
    var serie = "";
    var contadorPrimos = 0;
    for (var i = inicio; i <= fin; i++) {
        if (i <= 1) {
        } 
        else if (i === 2 || i === 3) {
            serie += i + " ";
            contadorPrimos++;
        } 
        else if (i % 2 !== 0) {   
            var esPrimo = true;
            for (var j = 3; j * j <= i; j += 2) {
                if (i % j === 0) {
                    esPrimo = false;
                    break;
                }
            }
            if (esPrimo) {
                serie += i + " ";
                contadorPrimos++;
            }
        }
    }
    if (serie === "") {
        document.getElementById("serie").innerHTML = " No se encontraron números primos";
    } else {
        document.getElementById("serie").innerHTML = "La serie es : " + serie;
    }
    document.getElementById("total").innerHTML = "Total de números en la serie : " + (fin - inicio + 1);
    document.getElementById("primo").innerHTML = " total de numeros primos : " + contadorPrimos;
}