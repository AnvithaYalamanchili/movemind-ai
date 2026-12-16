
package com.movemind.auth_service.service;

import com.movemind.auth_service.dto.request.LoginRequest;
import com.movemind.auth_service.dto.response.LoginResponse;
import com.movemind.auth_service.entity.Account;
import com.movemind.auth_service.repository.AccountRepository;
import com.movemind.auth_service.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.stream.Collectors;
import com.movemind.auth_service.entity.Role;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class LoginService {

    private final AccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public LoginService(
            AccountRepository accountRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        Account account = accountRepository
                .findByEmailIgnoreCase(email)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                account.getPasswordHash())) {

            throw new IllegalArgumentException(
                    "Invalid email or password");
        }

        if (!account.isEnabled()) {
            throw new IllegalArgumentException(
                    "Your account is disabled");
        }

        Set<String> roles = account.getRoles()
        .stream()
        .map(Role::getName)
        .collect(Collectors.toSet());

String token = jwtService.generateToken(
        account.getId(),
        account.getEmail(),
        roles
);

        return new LoginResponse(
                token,
                account.getId(),
                account.getFullName(),
                account.getEmail());
    }
}