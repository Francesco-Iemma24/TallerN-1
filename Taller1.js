function calcularEntrada(){
    let edad=parseInt(document.getElementById("edad").value);
    let precio;
  
  switch(true){
   
    case (edad>1 && edad<4):

        precio=0;
        break;

    case(edad>=4 && edad<=8):

        precio=2;
        break;  
        
    case(edad>=9 && edad<=16):

        precio=5;
        break;  
        
    case(edad>=17&&edad<=35):

        precio=7;
        break;   

    case(edad>35):

        precio=10;
        break;    
        
        default:
        case (edad<0||isNaN(edad)):
        mostrarAlertas("warning",`Edad Invalidad,Ingrese solo valores Numericos Positivos`);
        return;
  }
 
    mostrarAlertas("success",`El precio de la entrada es ${precio} USD`);
}

function determinarCategoria(){
    let codigo=(document.getElementById("codigo").value.toString()); 
    let pares=0;
    let digito;
    let categoria="";

    for(let i=0; i<codigo.length; i++){
      digito = parseInt(codigo[i]);

        if(digito%2==0){
            pares++;
        }
    }

    
    switch(pares){
        case 1:

        categoria="Staff";
        break;
        
        case 2:

        categoria="Directivo";
        break;
        
        case 3:

        categoria="Director General";
        break; 
        
        case 0:

        categoria="Seguridad";
        break

    }

    mostrarAlertas("success",`La categoria de los digitos ingresados es: ${categoria}`);
}

function calcularPendiente(){

  
    let x1=parseFloat(document.getElementById("x1").value);
    let x2=parseFloat(document.getElementById("x2").value);
    let y1=parseFloat(document.getElementById("y1").value);
    let y2=parseFloat(document.getElementById("y2").value);

         if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
        mostrarAlertas("warning", "Completa todos los campos con números");
        return;
    }

    if (x1 === x2) {
        mostrarAlertas("warning", "La pendiente es indefinida (división entre 0)");
        return;
    }

    let resultado = (y2 - y1) / (x2 - x1);

    mostrarAlertas("success", `Resultado de la pendiente es: ${resultado}`);
}


function calcularTemperatura(){
    
 let temperatura=parseFloat(document.getElementById("temperatura").value);
 let humedad=parseFloat(document.getElementById("humedad").value);
 let mensaje=document.getElementById("resultado");

    if(isNaN(temperatura)|| isNaN(humedad)){
     mostrarAlertas('warning', "Por favor, completar todos los campos correctamente con valores numericos");
            return;
    }

 if(temperatura<10){
    mostrarAlertas("success","Clima Frio");
 }else if(temperatura>=10&&temperatura <=25&&humedad<60){
    mostrarAlertas("success","Clima Templado y seco");
 }else if(temperatura>=10&&temperatura <=25&&humedad>=60){
    mostrarAlertas("success","Clima Templado y humedo");
 }else if(temperatura>=26&&temperatura<=35){
    mostrarAlertas("success","Clima Calido");
 }else if(temperatura>35){
    mostrarAlertas("success","Clima caluroso extremo, mantente hidratado");
 }else{
    mostrarAlertas("warning","Valores fuera de rango, verifica los datos");
 }


}

 function mostrarAlertas(tipo,texto){
        const mensaje = document.getElementById("mensaje");
        mensaje.className = `alert alert-${tipo}`;
        mensaje.textContent = texto;
    }

