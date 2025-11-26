# 🏓 Paddle API Keep-Alive Cron

Cron job en Node.js para mantener activa tu API de Render haciendo peticiones HTTP cada 9 minutos.

## 📋 ¿Por qué es necesario?

Render tiene un plan gratuito que pone las aplicaciones en modo "sleep" después de 15 minutos de inactividad. Este cron job evita eso haciendo peticiones periódicas a tu API.

## 🚀 Instalación

1. **Clonar o navegar al directorio:**
   ```bash
   cd c:\Projects\Franco\paddle\cron
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno (opcional):**
   ```bash
   cp .env.example .env
   ```
   
   Edita el archivo `.env` si necesitas cambiar la URL:
   ```
   API_URL=https://paddleapi.onrender.com/api/players
   ```

## ▶️ Uso

### Ejecutar en desarrollo:
```bash
npm start
```

### O directamente:
```bash
node index.js
```

El cron job hará lo siguiente:
- ✅ Ejecutará un ping inmediatamente al iniciar
- ⏰ Programará pings automáticos cada 9 minutos
- 📝 Mostrará logs en consola con timestamp
- 🔄 Continuará ejecutándose hasta que lo detengas (Ctrl+C)

## 📊 Logs de ejemplo

```
🚀 Cron job iniciado - Ping cada 9 minutos
📍 URL objetivo: https://paddleapi.onrender.com/api/players
[2025-11-26T10:00:00.000Z] 🏓 Haciendo ping a la API...
[2025-11-26T10:00:01.234Z] ✅ Respuesta exitosa - Status: 200
[2025-11-26T10:09:00.000Z] 🏓 Haciendo ping a la API...
[2025-11-26T10:09:01.456Z] ✅ Respuesta exitosa - Status: 200
```

## 🔧 Configuración del Cron

El patrón de cron `*/9 * * * *` significa:
- Cada 9 minutos
- Todos los días
- Todos los meses
- Todas las horas

Para modificar la frecuencia, edita la línea en `index.js`:
```javascript
cron.schedule('*/9 * * * *', () => {
  pingAPI();
});
```

### Ejemplos de otros patrones:
- `*/5 * * * *` - Cada 5 minutos
- `*/10 * * * *` - Cada 10 minutos
- `*/14 * * * *` - Cada 14 minutos

## 🌐 Mantenerlo ejecutándose 24/7

Para que el cron job se ejecute permanentemente, tienes varias opciones:

### Opción 1: PM2 (Recomendado)
```bash
npm install -g pm2
pm2 start index.js --name paddle-keepalive
pm2 save
pm2 startup
```

### Opción 2: Servicio de Windows (Task Scheduler)
Crea una tarea programada que ejecute:
```
node c:\Projects\Franco\paddle\cron\index.js
```

### Opción 3: Desplegar en un servidor
Puedes desplegar este mismo cron job en:
- Render (gratis)
- Heroku
- Railway
- Cualquier VPS

## 📦 Dependencias

- **node-cron**: ^3.0.3 - Para programar tareas
- **axios**: ^1.7.2 - Para hacer peticiones HTTP
- **dotenv**: ^16.4.5 - Para manejar variables de entorno

## 📝 Notas

- El timeout de las peticiones está configurado a 30 segundos
- El cron job maneja errores graciosamente y continúa ejecutándose
- Los logs muestran el estado de cada petición con emojis para fácil lectura

## 🛑 Detener el cron

Presiona `Ctrl+C` en la terminal donde está corriendo el proceso.

Si usas PM2:
```bash
pm2 stop paddle-keepalive
```
