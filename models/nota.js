const { model, Schema } = require('mongoose');

const notaSchema = new Schema(
    {
        tituloNota: {
            type: String,
            required: true,
            trim: true
        },
        contenidoNota: {
            type: String,
            trim: true,
            default: ''
        },
        categoriaNota: {
            type: String,
            enum: ['General', 'Importante', 'Recordatorio', 'Idea', 'Otro'],
            default: 'General'
        }
    },
    { timestamps: true }
);

module.exports = model('Notas', notaSchema);
