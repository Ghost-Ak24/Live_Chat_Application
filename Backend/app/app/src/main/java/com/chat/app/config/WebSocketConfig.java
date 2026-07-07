package com.chat.app.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker  //its a way of routing message, middleman to direct the message
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry)
    {
        registry.addEndpoint("/chat")
                .setAllowedOriginPatterns("http://localhost:5173");
                    //sockjs for fallball if websocket is not supported just a campatability
    }
    /*STOMP tells both sides
       It provides a messaging structure and tells

    where the message should go
    who should receive it
    what type of message it is*/
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {

        //set a simple message broker to handle message from topic , pub - sub , those are subsrribed to topic, creating a channel
        registry.enableSimpleBroker("/topic");
        //except message with /app/sendmessage
        registry.setApplicationDestinationPrefixes("/app");
    }
}
