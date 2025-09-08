export function parametros (edad, enfermedades){
    if (edad >60 || enfermedades)w
        return
    

    }

    
}
let imc = indice_masa(60, 1.76)
console.log(imc.toFixed) // tofixed(2) redondea un nomero

export function categoria(imc){
    if (imc < 18.5){
        return "Bajo peso"

    }else if (imc >= 18.5 && imc < 24.9){
        return "Normal"

    }else if (imc >= 25 && imc < 29.9){
        return "Sobrepeso"

    }else {
        return "Obesidad"   

    }
} 
    export function calcular_mas(){
        let peso = parseFloat(document.querySelector('#peso').value);
        let altura = parseFloat(document.querySelector('#altura').value);
        let imc = indice_masa(peso, altura);
        let categoria_imc = categoria(imc);
        
        console.log(`Tu IMC es ${imc.toFixed(2)} y tu categoria es ${categoria_imc}`);
    }