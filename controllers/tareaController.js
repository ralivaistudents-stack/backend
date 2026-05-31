const Tarea = require('../models/tarea');

const crearTarea = async (req, res) => {
    try {
        const { tituloTarea, descripcionTarea, categoriaTarea, prioridadTarea, fechaActividad, horaActividad } = req.body;
        if (!tituloTarea) {
            return res.status(400).json({ mensaje: 'El título de la tarea es obligatorio' });
        }
        const nuevaTarea = new Tarea({ tituloTarea, descripcionTarea, categoriaTarea, prioridadTarea, fechaActividad, horaActividad });
        await nuevaTarea.save();
        res.status(201).json({ mensaje: 'Tarea creada exitosamente', tarea: nuevaTarea });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear la tarea', error: error.message });
    }
};

const obtenerTareas = async (req, res) => {
    try {
        const tareas = await Tarea.find().sort({ createdAt: -1 });
        res.status(200).json(tareas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener las tareas' });
    }
};

const obtenerTareasHoy = async (req, res) => {
    try {
        // Get today's date in DD/MM/YYYY format (matching Android app format)
        const hoy = new Date();
        const dia = String(hoy.getDate()).padStart(2, '0');
        const mes = String(hoy.getMonth() + 1).padStart(2, '0');
        const anio = hoy.getFullYear();
        const fechaHoy = `${dia}/${mes}/${anio}`;
        
        const tareas = await Tarea.find({ fechaActividad: fechaHoy }).sort({ horaActividad: 1 });
        res.status(200).json(tareas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener las tareas de hoy' });
    }
};

const obtenerTareaPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const tarea = await Tarea.findById(id);
        if (!tarea) {
            return res.status(404).json({ mensaje: 'Tarea no encontrada' });
        }
        res.status(200).json(tarea);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener la tarea' });
    }
};

const actualizarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        const tareaActualizada = await Tarea.findByIdAndUpdate(id, datosActualizados, { new: true, runValidators: true });
        if (!tareaActualizada) {
            return res.status(404).json({ mensaje: 'Tarea no encontrada para actualizar' });
        }
        res.status(200).json({ mensaje: 'Tarea actualizada exitosamente', tarea: tareaActualizada });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar la tarea' });
    }
};

const eliminarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const tareaEliminada = await Tarea.findByIdAndDelete(id);
        if (!tareaEliminada) {
            return res.status(404).json({ mensaje: 'Tarea no encontrada para eliminar' });
        }
        res.status(200).json({ mensaje: 'Tarea eliminada exitosamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al eliminar la tarea' });
    }
};

module.exports = { crearTarea, obtenerTareas, obtenerTareasHoy, obtenerTareaPorId, actualizarTarea, eliminarTarea };
