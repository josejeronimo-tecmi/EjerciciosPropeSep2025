//Una función es un conjunto de conjunto de lineas de codigo que tiene un objetivo
//El nombre de la función inicia con un verbo. 
function concatenarCadena(){
  nombreCliente=document.getElementById("cajaNombre").value;
  apaCliente=document.getElementById("cajaApellidoPaterno").value;
  amaCliente=document.getElementById("cajaApellidoMaterno").value;
  nombreCompleto=nombreCliente+" "+apaCliente+" "+amaCliente; 
  document.getElementById("cajaNombreCompleto").value=nombreCompleto; 
  // el metódo charAt trae el valor de la posición que se manda en el paramtro.
  document.getElementById("cajaPosicion").value=nombreCompleto.charAt(7);
}