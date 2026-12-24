# Usbong Chat (Desktop)

# Installation

We've tested `node-v26.15.0-x64.msi` to work on Windows 11 Pro OS.

1) Download `Node.js` for your OS and machine architecture.  https://nodejs.org/en/download 

2) Open Cmd Prompt Window.

3) Enter the command: `npm install ws`

<img src="https://github.com/usbong/chat/blob/main/screenshots/npmInstallWsV20261211.png" width="80%" height="80%">

4) In your project folder, enter the command: `node server.js`

5) Open a new Cmd Prompt Window.

6) In your project folder, enter the command: `node client.js`

<img src="https://github.com/usbong/chat/blob/main/screenshots/testSampleCodeNpmWsRefGoogleAI20261211.png" width="100%" height="100%">

# DEV NOTES

## Node.js Cmd Prompt

<img src="https://github.com/usbong/chat/blob/main/screenshots/testSampleCodeNodeJsWsRefW3SchoolsAI20261212.png" width="100%" height="100%">

## Node.js Firefox Browser

<img src="https://github.com/usbong/chat/blob/main/screenshots/testSampleCodeNodeJsWsBrowserRefW3SchoolsAI20261212.png" width="100%" height="100%">

## Node.js NW.js

<img src="https://github.com/usbong/chat/blob/main/screenshots/testSampleCodeNodeJsWsNWJSRefW3SchoolsAI20261212.png" width="100%" height="100%">

## 20261219

We now assign an ID to each client that connects to the server. This lets us identify which client had sent the message. At the moment, the message is sent to all connected clients. 

<img src="https://github.com/usbong/chat/blob/main/screenshots/usbongChatShoutoutCmdPromptServerV20261219.png" width="100%" height="100%">

<img src="https://github.com/usbong/chat/blob/main/screenshots/usbongChatShoutoutBrowserClientsV20261219.png" width="100%" height="100%">

## 20261221

The user's browser page now indicates the client's username. Right now, all users send to `user0`, the first user that connects to the server. Only the user who sends the message to `user0` as well as `user0` himself can see the message. The list of connected clients isn't yet sent to each of the clients. 

## 20261222

I've updated both the client (html file) and the server sides. Every time a new client connects to the server, it gets a list of all the clients currently connected to the server. Meanwhile, all the clients that are already connected to the server are notified by the newly connected client that he has just connected to the server. 

To implement this behavior, I've uncommented the code for the shoutout (20261219), and commented out the part where all the users sent their messages only to the first user that had connected to the server (20261221).

<img src="https://github.com/usbong/chat/blob/main/screenshots/usbongChatWsConnectedClients20261222.png" width="100%" height="100%">

## 20261223

The server now notifies all connected clients when a client has disconnected. 

<img src="https://github.com/usbong/chat/blob/main/screenshots/usbongChatWsNotifyClientsUponDisconnect20261223.png" width="40%" height="40%">

It is now also possible to send a message to a specific client using his username and by adding `::::` after it. For example, `user1` can send a message to `user0` via `user0::::hey`. Of course, `::::` could be changed to something else later on if necessary, but I chose to use it for now, because using only `::` might get misconstrued especially when the message uses it for some reason. `::::` seemed to me more unlikely to be used. Having said this, `::::`, along with the receiving client's username, is automatically removed in the message displayed on screen.

<img src="https://github.com/usbong/chat/blob/main/screenshots/usbongChatWsTargetClient20261223.png" width="100%" height="100%">

## 20261224

The server now automatically shortens the shoutout phrase whenever any user connects to it. Whereas before it was "user1 says to all connected clients: now connected: user1," it's now simply "user1 just connected."

<img src="https://github.com/usbong/chat/blob/main/screenshots/usbongChatShorterTextJustConnected20261224T1455.png" width="100%" height="100%">

# Helpful Resource

https://www.w3schools.com/nodejs/nodejs_websockets.asp

# Get PhilNITS Certified!

https://philnits.org/

# Open Source Software License

Copyright 2026 SYSON, MICHAEL B.

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

   http://www.apache.org/licenses/LICENSE-2.0
  
Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.

@company: USBONG<br/>
@author: SYSON, MICHAEL B.<br/>
@website address: http://www.usbong.ph<br/>
