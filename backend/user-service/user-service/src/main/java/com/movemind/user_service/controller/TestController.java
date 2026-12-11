
package com.movemind.user_service.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/users")
public class TestController {

    @GetMapping("/test")
    public Map<String, String> test(Authentication authentication) {

        return Map.of(
                "message", "User Service authentication successful!",
                "accountId", authentication.getName());
    }
}
