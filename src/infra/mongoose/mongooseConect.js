const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;

async function connectDB() {
  try {
    if (!mongod) {
      mongod = await MongoMemoryServer.create();
    }

    const mongoUri = mongod.getUri();

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }

    console.log('Conectado ao MongoDB em memória');
  } catch (error) {
    console.error('Erro ao conectar ao MongoDB:', error);
    throw error;
  }
}
module.exports = connectDB;