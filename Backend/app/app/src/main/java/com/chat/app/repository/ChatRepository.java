package com.chat.app.repository;

import com.chat.app.model.ChatMessage;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ChatRepository
        extends MongoRepository<ChatMessage, String> {

    List<ChatMessage> findByRoomNameOrderByTimestampAsc(String roomName);

}

