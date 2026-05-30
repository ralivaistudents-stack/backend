require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conexionDB = require('./config/database');

const app = express();

app.use(cors());
app.use(express.json());

conexionDB();

app.get('/api/prueba', (req, res) => {
    res.json({
        mensaje: '¡Agenda Personal API funcionando correctamente!',
        estado: 'OK',
        version: '2.0.0'
    });
});

const tareaRoutes = require('./routes/tareaRoutes');
const notaRoutes = require('./routes/notaRoutes');

app.use('/api', tareaRoutes);
app.use('/api', notaRoutes);

app.use((req, res) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor Agenda Personal corriendo en el puerto ${PORT}`);
});
