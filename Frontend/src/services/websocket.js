import { Client } from "@stomp/stompjs";

let stompClient = null;

export const connectWebSocket = (roomName, onMessageReceived) => {

    stompClient = new Client({

        brokerURL: "ws://localhost:8080/chat",

        reconnectDelay: 5000,

        onConnect: () => {

            console.log("Connected");

            stompClient.subscribe(
                `/topic/room/${roomName}`,
                (message) => {
                    onMessageReceived(
                        JSON.parse(message.body)
                    );
                }
            );

        },

        onStompError: (frame) => {
            console.error(frame);
        }

    });

    stompClient.activate();

};

export const sendMessage = (message) => {

    if(stompClient && stompClient.connected){

        stompClient.publish({

            destination:"/app/sendMessage",

            body:JSON.stringify(message)

        });

    }

};

export const disconnectWebSocket = ()=>{

    if(stompClient){

        stompClient.deactivate();

    }

};