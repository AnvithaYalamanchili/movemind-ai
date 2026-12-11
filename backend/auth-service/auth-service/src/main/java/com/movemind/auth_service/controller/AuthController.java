package com.movemind.auth_service.controller;

import com.movemind.auth_service.dto.request.RegisterRequest;
import com.movemind.auth_service.dto.response.RegisterResponse;
import com.movemind.auth_service.entity.Account;
import com.movemind.auth_service.service.RegistrationService;
import com.movemind.auth_service.service.LoginService;
import com.movemind.auth_service.dto.request.LoginRequest;
import com.movemind.auth_service.dto.response.LoginResponse;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController 
@RequestMapping("/api/v1/auth")

public class AuthController {
    private final RegistrationService registrationService;
    private final LoginService loginService;

    public AuthController(RegistrationService registrationService, LoginService loginService){
        this.registrationService=registrationService;
        this.loginService=loginService;
    }

        @PostMapping("/register")
        public ResponseEntity<RegisterResponse> register(@Valid @RequestBody RegisterRequest request) {
            RegisterResponse response =registrationService.register(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        }

        @PostMapping("/login")
        public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request){
            LoginResponse response=loginService.login(request);
            return ResponseEntity.ok(response);
        }
    }
