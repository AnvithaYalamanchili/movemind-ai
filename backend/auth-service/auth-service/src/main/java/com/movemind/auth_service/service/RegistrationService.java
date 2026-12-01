
package com.movemind.auth_service.service;

import com.movemind.auth_service.dto.request.RegisterRequest;
import com.movemind.auth_service.dto.response.RegisterResponse;
import com.movemind.auth_service.entity.Account;
import com.movemind.auth_service.entity.Role;
import com.movemind.auth_service.repository.AccountRepository;
import com.movemind.auth_service.repository.RoleRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.stream.Collectors;

@Service
public class RegistrationService {

    private final AccountRepository accountRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public RegistrationService(
            AccountRepository accountRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder) {

        this.accountRepository = accountRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public RegisterResponse register(RegisterRequest request) {

        String email = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        if (accountRepository.existsByEmailIgnoreCase(email)) {
            throw new IllegalArgumentException(
                    "An account with this email already exists");
        }

        String roleName = request.getRole()
                .trim()
                .toUpperCase(Locale.ROOT);

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invalid registration role"));

        Account account = new Account();

        account.setFullName(request.getFullName().trim());
        account.setEmail(email);
        account.setPasswordHash(
                passwordEncoder.encode(request.getPassword()));
        account.setAuthProvider("LOCAL");
        account.setProviderUserId(null);
        account.setEmailVerified(false);
        account.setEnabled(true);

        account.getRoles().add(role);

        Account savedAccount = accountRepository.save(account);

        return new RegisterResponse(
                savedAccount.getId(),
                savedAccount.getFullName(),
                savedAccount.getEmail(),
                savedAccount.getRoles()
                        .stream()
                        .map(Role::getName)
                        .collect(Collectors.toSet()),
                "Registration successful");
    }
}
