function formulario(event) {
    event.preventDefault(); //Evita que se recarge automati

    const selectElement = document.getElementById('tipoServicio'); //Obtener datos formulario
    let nombre = document.getElementById('nombre').value;
    let telefono = document.getElementById('telefono').value;
    let correo = document.getElementById('correo').value;
    let servicio = selectElement.options[selectElement.selectedIndex].text; //Obtener el valor de la selección
    let servicioValue = selectElement.value;
    let numeroEquipos = document.getElementById('numeroEquipos').value;
    let numeroDias = document.getElementById('numeroDias').value;
    let diasAdicionales = document.getElementById('diasAdicionales').value;
    let valorAlquiler = 35000;
    let subtotalInicial = numeroEquipos * numeroDias * valorAlquiler;
    let subtotalAdicional = numeroEquipos * diasAdicionales * valorAlquiler;
    let incremento = 0;
    let descuentoTotal = 0;

    if (nombre.trim() === "" || telefono.trim() === "" || correo.trim() === "" || servicioValue === "op0") { //Trim identifica espacios vacíos
        alert("Error: Los campos no pueden estar vacíos");
        return;
    } 

    for (let i = 0; i < nombre.length; i++) { //Mirar letra por letra
        if (!isNaN(nombre[i]) && nombre[i] !== " ") { //El ! invierte, entonces si esto sí es un número y dif a espacio
            alert("El nombre no puede tener números.");
            return;
        }
    }

    if (correo.indexOf("@") === -1 || correo.indexOf(".") === -1) { //Busca dentro del texto, y si no hay(-1)...
        alert("El correo debe contener un '@' y un '.'");
        return;
    } 
    
    if (numeroEquipos <= 0 || numeroDias <= 0) {
        alert("La cantidad de equipos y días debe ser mayor a 0.");
        return;
    } else {
        if (numeroEquipos < 2) {
            alert("Tiene que ser minimo 2 equipos")
        }
    }

    if (servicio === "Fuera de la ciudad") {
        incremento = subtotalInicial * 0.05;
    } 
    
    if (servicio === "Dentro del establecimiento donde se tiene el local con los equipos") {
        descuentoTotal = subtotalInicial * 0.05;
    }

    if (diasAdicionales >= 3) {
        let vecesDesc = Math.floor(diasAdicionales / 3); //Quita decimales y divide en grupos de 3
        descuentoTotal = descuentoTotal + (subtotalAdicional * (vecesDesc * 0.02));
    }

    let totalFinal = (subtotalInicial + subtotalAdicional + incremento) - descuentoTotal;
    let idGenerado = Math.floor(Math.random() * 100);

    document.getElementById('identificador').textContent = "CL-" + idGenerado;
    document.getElementById('nombreCliente').textContent = nombre;
    document.getElementById('telefonoCliente').textContent = telefono;
    document.getElementById('correoCliente').textContent = correo;
    document.getElementById('Servicio').textContent = servicio;
    document.getElementById('cantidadEquipos').textContent = numeroEquipos;
    document.getElementById('cantidadDias').textContent = numeroDias;
    document.getElementById('valorAlquiler').textContent = subtotalInicial;
    document.getElementById('Adicionales').textContent = diasAdicionales;
    document.getElementById('valorAdicional').textContent = subtotalAdicional;
    document.getElementById('descuento').textContent = descuentoTotal;
    document.getElementById('totalPago').textContent = totalFinal;
}