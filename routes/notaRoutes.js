const express = require('express');
const router = express.Router();
const { crearNota, obtenerNotas, obtenerNotaPorId, actualizarNota, eliminarNota } = require('../controllers/notaController');

router.post('/crear-nota', crearNota);
router.get('/obtener-notas', obtenerNotas);
router.get('/obtener-nota/:id', obtenerNotaPorId);
router.put('/actualizar-nota/:id', actualizarNota);
router.delete('/eliminar-nota/:id', eliminarNota);

module.exports = router;
