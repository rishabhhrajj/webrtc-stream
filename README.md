# WebRTC Real-Time Video Streaming

A browser-based real-time video streaming application built using WebRTC, Socket.IO, Express, and ngrok. This project allows a broadcaster to stream live camera footage from a PC and enables viewers to watch the stream remotely using a shared link.

## Features

* Real-time camera streaming
* Peer-to-peer communication using WebRTC
* Remote viewing from mobile devices
* Socket.IO signaling server
* STUN server integration for NAT traversal
* Public internet access using ngrok

## Tech Stack

* Node.js
* Express.js
* WebRTC
* Socket.IO
* ngrok
* HTML
* JavaScript

## Project Structure

```text
webrtc-stream/
│
├── server.js
├── package.json
├── package-lock.json
│
└── public/
    ├── index.html
    ├── viewer.html
    └── app.js
```

## How It Works

1. Broadcaster opens `index.html`
2. Camera access is requested using `getUserMedia()`
3. WebRTC peer connection is created
4. Socket.IO exchanges signaling messages
5. Viewer opens `viewer.html`
6. Stream is transmitted directly between peers

## Installation

Clone repository:

```bash
git clone https://github.com/rishabhhrajj/webrtc-stream.git
cd webrtc-stream
```

Install dependencies:

```bash
npm install
```

Run server:

```bash
node server.js
```

Expose locally hosted server:

```bash
ngrok http 3000
```

## Usage

Broadcaster:

```text
https://YOUR_NGROK_URL/index.html
```

Viewer:

```text
https://YOUR_NGROK_URL/viewer.html
```

## Learning Outcomes

This project helped in understanding:

* WebRTC architecture
* Signaling using Socket.IO
* ICE candidates and STUN servers
* Peer-to-peer media transfer
* Real-time communication systems
* Git and GitHub workflow

## Future Improvements

* Multi-viewer support
* TURN server integration
* Authentication system
* Recording streams
* Better UI design
* Screen sharing

## Author

Rishabh Raj
