import cron from 'node-cron';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

// URL de la API que queremos mantener activa
const API_URL = process.env.API_URL || 'https://paddleapi.onrender.com/api/players';

// Función para hacer ping a la API
async function pingAPI() {
  const timestamp = new Date().toISOString();
  
  try {
    console.log(`[${timestamp}] 🏓 Haciendo ping a la API...`);
    
    const response = await axios.get(API_URL, {
      timeout: 30000, // 30 segundos timeout
      headers: {
        'User-Agent': 'Paddle-KeepAlive-Cron/1.0'
      }
    });
    
    console.log(`[${timestamp}] ✅ Respuesta exitosa - Status: ${response.status}`);
  } catch (error) {
    if (error.response) {
      // El servidor respondió con un código de error
      console.error(`[${timestamp}] ⚠️  Error ${error.response.status}: ${error.response.statusText}`);
    } else if (error.request) {
      // La petición fue hecha pero no hubo respuesta
      console.error(`[${timestamp}] ❌ No se recibió respuesta del servidor`);
    } else {
      // Algo pasó al configurar la petición
      console.error(`[${timestamp}] ❌ Error: ${error.message}`);
    }
  }
}

// Ejecutar ping inicial
console.log('🚀 Cron job iniciado - Ping cada 9 minutos');
console.log(`📍 URL objetivo: ${API_URL}`);
pingAPI();

// Programar el cron job para ejecutarse cada 9 minutos
// Patrón: */9 * * * * = cada 9 minutos
cron.schedule('*/9 * * * *', () => {
  pingAPI();
});

// Mantener el proceso ejecutándose
process.on('SIGINT', () => {
  console.log('\n👋 Deteniendo cron job...');
  process.exit(0);
});
