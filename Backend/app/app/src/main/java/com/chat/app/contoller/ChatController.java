package com.chat.app.contoller;

//it will handle all incoming message from frontend and brodcaste it
import com.chat.app.model.ChatMessage;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController

public class ChatController {

    //its map the websocket message to the destination which is sendto() here
    @MessageMapping("/sendMessage")
    //send that message to all the client subscribed to this topic
    @SendTo("/topic/messages")
    public ChatMessage sendMessage (ChatMessage message)
    {
        return message; //this is returned to sendto() functiob
    }

    @GetMapping
    public String chat() {
        return "chat";
    }
}
