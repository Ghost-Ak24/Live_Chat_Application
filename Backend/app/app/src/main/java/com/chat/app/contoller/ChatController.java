package com.chat.app.contoller;


import org.springframework.web.bind.annotation.RestController;

@RestController

public class ChatController {
    public ChatMessage sendMessage (ChatMessage message)
    {
        return message;
    }
}
