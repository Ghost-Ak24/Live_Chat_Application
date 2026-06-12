import { Client } from "@stomp/stompjs";

let stompClient = null;

export const connectWebSocket = (onMessageReceived) => {
  stompClient = new Client({
    brokerURL: "ws://localhost:8080/chat",
    reconnectDelay: 5000,
  });

  stompClient.onConnect = () => {
    console.log("Connected!");

    stompClient.subscribe("/topic/messages", (message) => {
      onMessageReceived(JSON.parse(message.body));
    });
  };

  stompClient.activate();
};

export const sendMessage = (message) => {
  if (stompClient?.connected) {
    stompClient.publish({
      destination: "/app/sendMessage",
      body: JSON.stringify(message),
    });
  }
};