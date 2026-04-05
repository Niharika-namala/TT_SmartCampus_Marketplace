package com.marketplace.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AiChatController {

    @PostMapping("/ai-chat")
    public ResponseEntity<Map<String, String>> chatWithAi(@RequestBody Map<String, String> request) {
        String query = request.getOrDefault("query", "");
        
        // Mock AI Logic handling query
        String answer = generateMockResponse(query);
        
        Map<String, String> response = new HashMap<>();
        response.put("answer", answer);
        
        return ResponseEntity.ok(response);
    }

    private String generateMockResponse(String query) {
        String lowerQuery = query.toLowerCase();
        
        if (lowerQuery.contains("sell") || lowerQuery.contains("post")) {
            return "To sell an item, simply log in to your account and click the 'Post Item' link in the top navigation bar. Fill out your details and submit!";
        } else if (lowerQuery.contains("buy") || lowerQuery.contains("contact")) {
            return "When you see an item you like on the Home page, click on it to view its details. Click the 'Contact Seller' button to negotiate.";
        } else if (lowerQuery.contains("fee") || lowerQuery.contains("cost")) {
            return "Platform usage is absolutely free for all campus students!";
        } else {
            return "I'm a specialized Campus AI! I can help you with anything related to buying, selling, or navigating the platform.";
        }
    }
}
