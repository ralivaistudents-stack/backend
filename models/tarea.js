const { model, Schema } = require('mongoose');

const tareaSchema = new Schema(
    {
        tituloTarea: {
            type: String,
            required: true,
            trim: true
        },
        descripcionTarea: {
            type: String,
            trim: true,
            default: ''
        },
        categoriaTarea: {
            type: String,
            enum: ['Trabajo', 'Estudio', 'Hogar', 'Personal', 'Salud', 'Otro'],
            default: 'Personal'
        },
        prioridadTarea: {
            type: String,
            enum: ['Alta', 'Media', 'Baja'],
            default: 'Media'
        },
        fechaActividad: {
            type: String,
            default: ''
        },
        horaActividad: {
            type: String,
            default: ''
        }
    },
    { timestamps: true }
);

module.exports = model('Tareas', tareaSchema);
