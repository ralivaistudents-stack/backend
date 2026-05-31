const Nota = require('../models/nota');

const crearNota = async (req, res) => {
    try {
        const { tituloNota, contenidoNota, categoriaNota } = req.body;
        if (!tituloNota) {
            return res.status(400).json({ mensaje: 'El título de la nota es obligatorio' });
        }
        const nuevaNota = new Nota({ tituloNota, contenidoNota, categoriaNota });
        await nuevaNota.save();
        res.status(201).json({ mensaje: 'Nota creada exitosamente', nota: nuevaNota });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear la nota', error: error.message });
    }
};

const obtenerNotas = async (req, res) => {
    try {
        const notas = await Nota.find().sort({ createdAt: -1 });
        res.status(200).json(notas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener las notas' });
    }
};

const obtenerNotaPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const nota = await Nota.findById(id);
        if (!nota) return res.status(404).json({ mensaje: 'Nota no encontrada' });
        res.status(200).json(nota);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener la nota' });
    }
};

const actualizarNota = async (req, res) => {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        const notaActualizada = await Nota.findByIdAndUpdate(id, datosActualizados, { new: true, runValidators: true });
        if (!notaActualizada) {
            return res.status(404).json({ mensaje: 'Nota no encontrada para actualizar' });
        }
        res.status(200).json({ mensaje: 'Nota actualizada exitosamente', nota: notaActualizada });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar la nota' });
    }
};

const eliminarNota = async (req, res) => {
    try {
        const { id } = req.params;
        const notaEliminada = await Nota.findByIdAndDelete(id);
        if (!notaEliminada) return res.status(404).json({ mensaje: 'Nota no encontrada para eliminar' });
        res.status(200).json({ mensaje: 'Nota eliminada exitosamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al eliminar la nota' });
    }
};

module.exports = { crearNota, obtenerNotas, obtenerNotaPorId, actualizarNota, eliminarNota };
