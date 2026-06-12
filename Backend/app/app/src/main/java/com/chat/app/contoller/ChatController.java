package com.chat.app.contoller;

//it will handle all incoming message from frontend and brodcaste it
import com.chat.app.model.ChatMessage;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Controller

public class ChatController {

    //its map the websocket message to the destination which is sendto() here
    @MessageMapping("/sendMessage")
    //send that message to all the client subscribed to this topic
    @SendTo("/topic/messages")
    public ChatMessage sendMessage (ChatMessage message)
    {
        if(message.getContent() == null ||
                message.getContent().trim().isEmpty()) {
            return null;
        }

        return message; //this is returned to sendto() function
    }
}
