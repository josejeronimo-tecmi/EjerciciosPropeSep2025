function convertidorMetrosKilometros(){
    //Una variable es un espacio de memoria que sirve para almacenar un valor
   //Asigna el valor de la cajaMetros de la página a la variable metros. 
    metros=parseInt(document.getElementById("cajaMetros").value); 
   //Operación 
   kilometros=metros/1000;
   //Asignar el valor de la variable kilometros en la cajaKilometros de la página. 
   document.getElementById("cajaKilometros").value=kilometros;
}
  