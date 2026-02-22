const url = "https://api.sampleapis.com/movies/action";

let peliculas = [];

// 🔹 Obtener datos de la API
fetch(url)
  .then(response => response.json())
  .then(data => {
    peliculas = data;
    mostrarDatos(peliculas);
  })
  .catch(error => console.log(error));

// 🔹 Evento del formulario de búsqueda
document.getElementById("formBusqueda").addEventListener("submit", function(e) {
  e.preventDefault(); // evita recargar la página

  const texto = document.getElementById("buscador").value.toLowerCase().trim();

  if (texto === "") {
    mostrarDatos(peliculas);
    return;
  }

  const resultados = peliculas.filter(pelicula =>
    pelicula.title.toLowerCase().includes(texto)
  );

  mostrarDatos(resultados);
});

// 🔹 Función para llenar la tabla
function mostrarDatos(datos) {
  const tabla = document.querySelector("#tablaPeliculas tbody");
  tabla.innerHTML = "";

  if (datos.length === 0) {
    tabla.innerHTML = "<tr><td colspan='3'>No se encontraron resultados</td></tr>";
    return;
  }

  datos.forEach(pelicula => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${pelicula.title}</td>
      <td>${pelicula.year ? pelicula.year : "N/A"}</td>
      <td>${pelicula.genres ? pelicula.genres.join(", ") : "N/A"}</td>
    `;

    tabla.appendChild(fila);
  });
}