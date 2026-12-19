/*
'
' Copyright 2026 USBONG
'
' Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You ' may obtain a copy of the License at
'
' http://www.apache.org/licenses/LICENSE-2.0
'
' Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, ' WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing ' permissions and limitations under the License.
'
' @company: USBONG
' @author: SYSON, MICHAEL B.
' @date created: 20261211
' @date updated: 20261219; from 20261211
' @website address: http://www.usbong.ph
'
'  Reference: "javascript websocket server windows"
'  Google AI; YouTube Devisty
'
*/

const { WebSocketServer } = require('ws');

// Create a WebSocket server listening on port 8080
const wss = new WebSocketServer({ port: 8080 });

const clients = new Map();

var iClientIdCount=0;

wss.on('connection', (ws) => {

  //edited by Mike, 20261219
  console.log('New client connected');

  // 1. Generate and attach a custom ID  
  //const id = randomUUID();
  var sClientId="user"+iClientIdCount; //use count as the id for now

  ws.id = sClientId; //id
  clients.set(sClientId, ws);
  
  iClientIdCount++;

  console.log(`Client connected: ${ws.id}`); 
  
  // Send a welcome message to the connected client
  ws.send('Welcome to the Windows WebSocket server!');

  // Handle incoming messages from the client
  ws.on('message', (data) => {
    console.log(`Received from ${ws.id}: ${data}`);
    
	//removed by Mike, 20261219
	// Echo the message back
    //ws.send(`Server received from ${ws.id}: ${data}`);


	  //added by Mike, 20261219
	  //--------------------------------
	  // Iterate over all connected clients
	  wss.clients.forEach((client) => {
		// Always check that the connection is actually open before sending data
		if (client.readyState === WebSocket.OPEN) {
		  //client.send(`Hello to all connected clients! ${data}`);
		  
		  client.send(`${ws.id} says to all connected clients: ${data}`);
		}
	  });

  });

/*
  // Get the total number of connected clients
  console.log(`Total connected: ${wss.clients.size}`);
*/
  //--------------------------------

  ws.on('close', () => {
	//edited by Mike, 20261219
    //console.log('Client disconnected');
	
	clients.delete(ws.id);
    console.log(`Client disconnected: ${ws.id}`);	
  });
});

console.log('WebSocket server running on ws://localhost:8080');