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
' @date updated: 20261224; from 20261223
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
  //ws.send('Welcome to the Windows WebSocket server!');
  //ws.send(`You are: ${ws.id}`);
  ws.send(`${ws.id}`);


  //added by Mike, 20261222
  //also put in client side instead

  //shoutout the clients list to all connected clients
  //every time a new client connects;
  iCount=0; //var

  //console.log(`--`); 

  wss.clients.forEach((client) => {
	//console.log(`${client.id} is connected`); 
	ws.send(`${client.id} is connected`);
  });

/* //TODO: -update: this
  //added by Mike, 20261223
  //update connected clients list;
  // Iterate over all connected clients
  var iCount=0;
  var arrayConnectedClientsList=[];
  
  wss.clients.forEach((client) => {
    var sCurrClient="user"+iCount;

	// Always check that the connection is actually open before sending data
	
    console.log(`${clients.get(sCurrClient)}`);
	
	if (clients.get(sCurrClient) === client) {
	  if (client.readyState === WebSocket.OPEN) {
		  arrayConnectedClientsList[iCount]=sCurrClient;
		  client.send(`arrayConnectedClientsListElement:${sCurrClient}`);
	  }
	}
	
	iCount++;
  });

  //client.send(`${ws.id} says to all connected clients: ${data}`);
*/


  // Handle incoming messages from the client
  ws.on('message', (data) => {
    console.log(`Received from ${ws.id}: ${data}`);
    
	//removed by Mike, 20261219
	// Echo the message back
    //ws.send(`Server received from ${ws.id}: ${data}`);

	  //added by Mike, 20261223
	  //Google AI;
	  const rawData = typeof data === 'string' ? data : new TextDecoder().decode(data);
	  
	  var updatedData="";
	
	  sTargetClientReceiver="";
	  if (rawData.indexOf("::::")!==-1) {
	    //console.log("::::");
		sTargetClientReceiver=rawData.substring(0,rawData.indexOf("::::"));//"user0";
		sClientSender=ws.id;
		  
		console.log("receiver: "+sTargetClientReceiver);
		console.log("sender: "+ws.id);		
		
		updatedData=rawData.substring(rawData.indexOf("::::")+"::::".length);
	  }


	  //edited by Mike, 20261221; from 20261219
	  //shoutout
	  //--------------------------------
	  // Iterate over all connected clients
	  wss.clients.forEach((client) => {
		// Always check that the connection is actually open before sending data
		if (client.readyState === WebSocket.OPEN) {
		  if (sTargetClientReceiver.length !== 0) {
			  if ((client.id === sTargetClientReceiver) ||
				  (client.id === sClientSender)) {
				client.send(`${sClientSender} says to ${sTargetClientReceiver}: ${updatedData}`);
			  }
		  }
		  else {
			//added by Mike, 20261224
			sJustConnectedPhrase=ws.id+" just connected";
			
			if (rawData === sJustConnectedPhrase) {
				if (ws.id !== client.id) {
					client.send(`${data}`);
				}
				else {
					//no need to notify self
				}
			}
			else {
				//client.send(`Hello to all connected clients! ${data}`);
				client.send(`${ws.id} says to all connected clients: ${data}`);
			}
		  }
		}
	  });

/*
	  //added by Mike, 20261221
	  iCount=0; //var
	  wss.clients.forEach((client) => {
		// Always check that the connection is actually open before sending data
		if (client.readyState === WebSocket.OPEN) {
		  //client.send(`Hello to all connected clients! ${data}`);
			
		  //TODO: -update: this; currently only sends to user0;
		  sTargetClientReceiver="user0";
		  sClientSender=ws.id;
		  
		  //console.log(ws.id);
		  console.log("receiver: "+sTargetClientReceiver);
		  console.log("sender: "+ws.id);
			
		  var sCurrClient="user"+iCount;
	
		  if ((sCurrClient === sTargetClientReceiver) ||
		      (sCurrClient === sClientSender)) {
			client.send(`${ws.id} says to user0: ${data}`);
		  }
		}
		  
	    iCount++;
	  });
*/

	  //client.send(`testing: ${clients.get(0)}`);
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

    //added by Mike, 20261223
	//notify everyone
    wss.clients.forEach((client) => {
	  if (client.readyState === WebSocket.OPEN) {
	    client.send(`${ws.id} disconnected`);
	  }
    });

  });
});

//noted by Mike, 20261222; change the server address that the client connects to in the client side; 
console.log('WebSocket server running on ws://localhost:8080');
//console.log('WebSocket server running on ws://192.168.1.99:8080');