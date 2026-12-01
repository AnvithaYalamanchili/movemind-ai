package com.movemind.auth_service.controller;

import com.movemind.auth_service.dto.request.RegisterRequest;
import com.movemind.auth_service.dto.response.RegisterResponse;
import com.movemind.auth_service.entity.Account;
import com.movemind.auth_service.service.RegistrationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController 
@RequestMapping("/api/v1/auth")

public class AuthController {
    private final RegistrationService registrationService;

    public AuthController(RegistrationService registrationService){
        this.registrationService=registrationService;
    }

        @PostMapping("/register")
        public ResponseEntity<RegisterResponse> register(@Valid @RequestBody RegisterRequest request) {
            RegisterResponse response =registrationService.register(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        }

        

    }
