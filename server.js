// Install dulu: npm install ws
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

console.log('WebSocket server running on ws://localhost:8080');

wss.on('connection', function connection(ws) {
  console.log('Client connected');

  // Kirim data real-time setiap 2 detik
  setInterval(() => {
    const data = {
      message: "Data dari server " + new Date().toLocaleTimeString()
    };
    ws.send(JSON.stringify(data));
  }, 2000);

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
