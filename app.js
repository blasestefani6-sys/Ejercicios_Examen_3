
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');


const memoriaRAM = (os.totalmem() / (1024 ** 3)).toFixed(2);

console.log("Memoria RAM del sistema", memoriaRAM, "GB");


const rutaContador = path.join(__dirname, 'datos', 'contador.txt');


if (!fs.existsSync(rutaContador)) {
    fs.writeFileSync(rutaContador, '0');
}


const server = http.createServer((req, res) => {

    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    let contador = fs.readFileSync(rutaContador, 'utf8');

  
    let numero = parseInt(contador);
    numero++;


    fs.writeFileSync(rutaContador, numero.toString());

   
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    const html = `
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<title>Métrica de Tráfico</title>
</head>

<body style="text-align:center; padding-top:100px; font-family:Arial;">

<h1 style="font-size:3em; color:#4a5568;">
Visitas Acumuladas
</h1>

<div style="font-size:5em; font-weight:bold; color:#3182ce;">
${numero}
</div>

<p>
Refresca la página para forzar la lectura/escritura síncrona en el servidor.
</p>

<hr>

<p>
Memoria RAM del sistema: <strong>${memoriaRAM} GB</strong>
</p>

</body>

</html>
`;

    res.end(html);

});

const PUERTO = 3004;

server.listen(PUERTO, () => {
    console.log(`Servidor 4 activo en http://localhost:${PUERTO}`);
});
