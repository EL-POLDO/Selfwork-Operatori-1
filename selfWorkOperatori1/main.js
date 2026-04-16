/*  Crea 5 variabili contenenti un numero e scrivi un programma in modo da ottenere la somma tra questi numeri e la media.

In console poi mostra la seguente frase: "La somma tra i numeri equivale a … e la media equivale a…"  */

let num1 = 43;
let num2 = 91;
let num3 = 21; 
let num4 = 15;
let num5 = 194;

let somma = num1 + num2 + num3 + num4 + num5;
let media = somma / 5;

let frase = 'La somma tra i numeri equivale a ' + somma + ' e la media equivale a ' + media;

console.log(frase);