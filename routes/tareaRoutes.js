const express = require('express');
const router = express.Router();
const { crearTarea, obtenerTareas, obtenerTareasHoy, obtenerTareaPorId, actualizarTarea, eliminarTarea } = require('../controllers/tareaController');

router.post('/crear-tarea', crearTarea);
router.get('/obtener-tareas', obtenerTareas);
router.get('/obtener-tareas-hoy', obtenerTareasHoy);
router.get('/obtener-tarea/:id', obtenerTareaPorId);
router.put('/actualizar-tarea/:id', actualizarTarea);
router.delete('/eliminar-tarea/:id', eliminarTarea);

module.exports = router;
