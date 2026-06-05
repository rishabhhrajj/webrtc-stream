const express = require("express");

const app = express();

const server =
require("http").createServer(app);

const io =
require("socket.io")(server);

app.use(
express.static("public")
);

io.on(
"connection",
socket => {

console.log(
"Connected:",
socket.id
);

socket.on(
"viewer-ready",
()=>{

console.log(
"Viewer Ready"
);

socket.broadcast.emit(
"viewer-ready"
);

});

socket.on(
"offer",
offer => {

console.log(
"Offer Sent"
);

socket.broadcast.emit(
"offer",
offer
);

});

socket.on(
"answer",
answer => {

console.log(
"Answer Sent"
);

socket.broadcast.emit(
"answer",
answer
);

});

socket.on(
"candidate",
candidate => {

socket.broadcast.emit(
"candidate",
candidate
);

});

socket.on(
"disconnect",
()=>{

console.log(
"Disconnected"
);

});

});

server.listen(
3000,
()=>{

console.log(
"Running on 3000"
);

});