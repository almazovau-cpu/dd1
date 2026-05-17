const socket = io();

let userName = "";

function login(){

    userName = document.getElementById("name").value;

    if(userName === ""){
        alert("Введите имя");
        return;
    }

    document.getElementById("login").classList.add("hidden");

    document.getElementById("chat").classList.remove("hidden");
}

function sendMessage(){

    const messageInput = document.getElementById("message");

    const text = messageInput.value;

    socket.emit("sendMessage", {
        name: userName,
        text: text
    });

    messageInput.value = "";
}

socket.on("receiveMessage", (data) => {

    const messages = document.getElementById("messages");

    const div = document.createElement("div");

    div.classList.add("message");

    div.innerHTML = `<b>${data.name}</b>: ${data.text}`;

    messages.appendChild(div);

});