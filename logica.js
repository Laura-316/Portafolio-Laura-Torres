// 1. Función para copiar el correo electrónico con un solo clic
const botonCopiar = document.getElementById('boton-copiar-correo');
const mensajeCopiado = document.getElementById('mensaje-copiado');

botonCopiar.addEventListener('click', function() {
    // Cambia este texto por tu correo real
    const miCorreo = 'tucorreo@ejemplo.com';

    navigator.clipboard.writeText(miCorreo).then(function() {
        // Muestra el mensaje de confirmación
        mensajeCopiado.style.display = 'block';

        // Oculta el mensaje después de 3 segundos
        setTimeout(function() {
            mensajeCopiado.style.display = 'none';
        }, 3000);
    });
});

// 2. Base de datos sencilla de tus artículos del blog
const misArticulos = {
    1: {
        etiqueta: "Buenas Prácticas • HTML y CSS",
        titulo: "3 reglas simples que uso para no enredarme en mi código HTML y CSS",
        contenido: `
            <p>Cuando estamos empezando, es muy normal escribir estilos por todas partes y luego no saber qué línea está cambiando el color de un botón. Estas tres reglas me ayudaron a mantener el orden:</p>
            <ul>
                <li><strong>1. Usar nombres descriptivos:</strong> En lugar de llamar a una caja "caja1" o "div-azul", prefiero nombres que expliquen su función, como <em>tarjeta-proyecto</em> o <em>boton-principal</em>.</li>
                <li><strong>2. Guardar los colores en variables:</strong> Definir la paleta de colores al inicio del archivo CSS permite cambiar el diseño completo sin buscar línea por línea.</li>
                <li><strong>3. Comentar cada sección:</strong> Poner títulos claros como <em>/* SECCIÓN DE PROYECTOS */</em> hace que volver al código días después sea muchísimo más rápido.</li>
            </ul>
            <p><strong>Conclusión:</strong> Un código limpio no es el más complicado, sino el que cualquier persona (incluida tú misma en un mes) puede leer sin esfuerzo.</p>
        `
    },
    2: {
        etiqueta: "Lógica y Java • Programación Orientada a Objetos",
        titulo: "¿Cómo entiendo las Clases y Objetos en Java sin memorizar definiciones?",
        contenido: `
            <p>Al principio, palabras como <em>clase</em>, <em>instancia</em> o <em>atributo</em> suenan muy técnicas. La forma más fácil en la que logré entenderlo fue comparándolo con algo cotidiano:</p>
            <ul>
                <li><strong>La Clase es el molde:</strong> Imagina el plano de una casa o un molde para hacer galletas. El molde por sí solo no es una galleta, pero define qué forma y características tendrá.</li>
                <li><strong>El Objeto es el resultado real:</strong> Cada galleta que sale de ese molde es un objeto. Todas comparten la misma estructura, pero cada una puede tener datos distintos (por ejemplo, distintos sabores o colores).</li>
                <li><strong>Los Métodos son las acciones:</strong> Son las cosas que ese objeto puede hacer, como calcular un precio, mostrar un mensaje o actualizar un estado.</li>
            </ul>
            <p><strong>Mi consejo:</strong> Antes de escribir código en Java, dibuja en papel qué características (atributos) y qué acciones (métodos) tiene el problema que quieres resolver.</p>
        `
    }
};

// Función para abrir la ventana con el artículo elegido
function abrirArticulo(numero) {
    const articulo = misArticulos[numero];
    
    document.getElementById('ventana-etiqueta').textContent = articulo.etiqueta;
    document.getElementById('ventana-titulo').textContent = articulo.titulo;
    document.getElementById('ventana-texto').innerHTML = articulo.contenido;
    
    document.getElementById('ventana-articulo').style.display = 'flex';
}

// Función para cerrar la ventana
function cerrarArticulo() {
    document.getElementById('ventana-articulo').style.display = 'none';
}

// Cerrar también si hacen clic fuera de la caja blanca
window.addEventListener('click', function(evento) {
    const ventana = document.getElementById('ventana-articulo');
    if (evento.target === ventana) {
        cerrarArticulo();
    }
});