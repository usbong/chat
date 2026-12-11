/* 
  Reference: "javascript websocket server windows"
  Google AI; YouTube Devisty
*/

const { WebSocketServer } = require('ws');

// Create a WebSocket server listening on port 8080
const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('New client connected');
  
  // Send a welcome message to the connected client
  ws.send('Welcome to the Windows WebSocket server!');

  // Handle incoming messages from the client
  ws.on('message', (data) => {
    console.log(`Received: ${data}`);
    // Echo the message back
    ws.send(`Server received: ${data}`);
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

console.log('WebSocket server running on ws://localhost:8080');