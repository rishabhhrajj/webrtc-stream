const socket = io();

const pc = new RTCPeerConnection({
    iceServers: [
        {
            urls: "stun:stun.l.google.com:19302"
        }
    ]
});

const localVideo =
document.getElementById("localVideo");

const remoteVideo =
document.getElementById("remoteVideo");

let localStream = null;

async function startBroadcaster(){

    localStream =
    await navigator.mediaDevices.getUserMedia({
        video:true,
        audio:true
    });

    localVideo.srcObject =
    localStream;

    localStream
    .getTracks()
    .forEach(track=>{

        pc.addTrack(
            track,
            localStream
        );

    });

}

if(window.role === "broadcaster"){

    startBroadcaster();

}

socket.on(
"viewer-ready",
async ()=>{

if(window.role !== "broadcaster")
return;

console.log(
"Viewer joined"
);

const offer =
await pc.createOffer();

await pc.setLocalDescription(
offer
);

socket.emit(
"offer",
offer
);

});

if(window.role === "viewer"){

socket.emit(
"viewer-ready"
);

}

socket.on(
"offer",
async offer=>{

if(window.role !== "viewer")
return;

console.log(
"Offer received"
);

await pc.setRemoteDescription(
offer
);

const answer =
await pc.createAnswer();

await pc.setLocalDescription(
answer
);

socket.emit(
"answer",
answer
);

});

socket.on(
"answer",
async answer=>{

if(window.role !== "broadcaster")
return;

console.log(
"Answer received"
);

await pc.setRemoteDescription(
answer
);

});

pc.ontrack =
event=>{

console.log(
"Track received"
);

if(remoteVideo){

remoteVideo.srcObject =
event.streams[0];

}

};

pc.onicecandidate =
event=>{

if(event.candidate){

socket.emit(
"candidate",
event.candidate
);

}

};

socket.on(
"candidate",
async candidate=>{

try{

await pc.addIceCandidate(
candidate
);

}
catch(err){

console.log(err);

}

});