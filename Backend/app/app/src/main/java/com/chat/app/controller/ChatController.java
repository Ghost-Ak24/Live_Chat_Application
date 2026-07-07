package com.chat.app.controller;

//it will handle all incoming message from frontend and brodcaste it
import com.chat.app.model.ChatMessage;
import com.chat.app.repository.ChatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.time.LocalDateTime;

import java.util.List;
@Controller
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final ChatRepository chatRepository;

    public ChatController(
            SimpMessagingTemplate messagingTemplate,
            ChatRepository chatRepository) {

        this.messagingTemplate = messagingTemplate;
        this.chatRepository = chatRepository;
    }

    @MessageMapping("/sendMessage")
    public void sendMessage(ChatMessage message) {

        message.setTimestamp(LocalDateTime.now());

        chatRepository.save(message);

        messagingTemplate.convertAndSend(
                "/topic/room/" + message.getRoomName(),
                message
        );
    }

    @GetMapping("/messages/{roomName}")
    public List<ChatMessage> getMessages(
            @PathVariable String roomName) {

        return chatRepository.findByRoomNameOrderByTimestampAsc(roomName);
    }
}