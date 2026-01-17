// Importamos el módulo http (nativo de Node.js)
const http = require('http');

// Creamos el servidor
const server = http.createServer((req, res) => {
  // Configuramos la cabecera de la respuesta
  res.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8'
  });

  // Enviamos la respuesta al navegador
  res.end('¡Hola Mundo!');
});

// Ponemos el servidor a escuchar en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
