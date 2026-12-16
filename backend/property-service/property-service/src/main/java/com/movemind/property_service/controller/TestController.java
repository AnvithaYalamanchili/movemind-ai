package com.movemind.property_service.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/properties")

public class TestController {
    @GetMapping("/test")
    public Map<String,String> test(Authentication auth){
        return Map.of(
            "message","Property service is working",
            "accountId",auth.getName()
        );
    }
}
