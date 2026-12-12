/* 
  Reference: "javascript websocket server windows"
  Google AI; YouTube benixal
*/

const socket = new WebSocket('ws://localhost:8080');
socket.onmessage = (event) => console.log(event.data);
socket.onopen = () => socket.send('Hello from browser!');