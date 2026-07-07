package com.chat.app.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Document(collation = "message")
@Data
@NoArgsConstructor
public class ChatMessage {

    private String id;
    private String roomName;
    private String sender;
    private String content;
    private LocalDateTime timestamp;
}
