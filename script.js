// funcion de flecha para hacer la operación indicada
const suma=(num1,num2)=>num1+num2;
//+++++++++++++++++++++++++++++++función para conectarse y comunicarse con el html
function calcularSuma(){
    const valor1=Number(document.getElementById("num1").value);
    const valor2=Number(document.getElementById("num2").value);
    document.getElementById("resultado").innerHTML="La suma es "+suma(valor1,valor2);
}
// funcion de flecha para hacer la operación indicada
const cuadrado=(num1)=>num1*num1;
//+++++++++++++++++++++función tradicional para conectarse y comunicarse al html
function calcularCuadrado(){
    const valor1=Number(document.getElementById("num1").value);
    document.getElementById("resultado").innerHTML="El cuadrado es "+cuadrado(valor1);
}
//++++++++++++++++++++++++++función flecha para hacer el cuadrado
const cuadrado2=()=>{
    const valor1=Number(document.getElementById("num1").value);
    const resultado=valor1*valor1;
    document.getElementById("resultado").innerHTML=`El cuadrado es ${resultado}`;
}
//++++++++++++++++Función de flecha para el número 2 (par)
const num2Par=()=>{
    const valor2=Number(document.getElementById("num2").value);
    if((valor2 % 2)==0){
        document.getElementById("resultado").innerHTML=`El número ${valor2} es par`;
    }else{
        document.getElementById("resultado").innerHTML=`El número ${valor2} es impar`;
    }
}