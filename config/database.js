const mongoose = require('mongoose');

const conexionDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/agendapersonal';
        await mongoose.connect(uri);
        console.log('✅ Conexión a MongoDB Atlas exitosa');
    } catch (error) {
        console.error('❌ Error al conectar a la base de datos:', error.message);
        process.exit(1);
    }
};

module.exports = conexionDB;
