let somma_dispari = 0;
let conteggio_dispari = 0;

for (let i = 1; i <= 20; i++) {
    if(i % 2 == 0){
        console.log(i);
    } else{
        somma_dispari += i;
        conteggio_dispari++;
    }
}

let media = somma_dispari / conteggio_dispari;
console.log("la media dei numeri dispari è: " + media);