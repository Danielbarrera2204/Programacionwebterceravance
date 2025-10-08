// src/api.ts

import express, { Request, Response } from 'express';

// Crea una instancia de la aplicación Express
const app = express();
const PORT = 3000; // Define el puerto donde correrá la API

// Middleware para que Express entienda JSON en las peticiones
app.use(express.json());

// --- Definir un Endpoint (Ruta) de Prueba ---
// Ruta: GET /api/saludo
app.get('/api/saludo', (req: Request, res: Response) => {
    // Cuando alguien llame a esta ruta, responderá con este JSON
    res.json({ 
        mensaje: '¡Hola desde la API de tu proyecto!',
        version: '1.0'
    });
});

// Puedes definir otra ruta, por ejemplo, para obtener datos
// Ruta: GET /api/usuarios
// app.get('/api/usuarios', (req: Request, res: Response) => {
//     // Aquí iría la lógica para obtener datos de una base de datos
//     const usuarios = [{ id: 1, nombre: 'Ana' }, { id: 2, nombre: 'Luis' }];
//     res.json(usuarios);
// });


// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor API escuchando en http://localhost:${PORT}`);
});