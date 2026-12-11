package com.movemind.user_service.repository;

import com.movemind.user_service.entity.RenterOnboarding;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RenterOnboardingRepository
        extends JpaRepository<RenterOnboarding, Long> {

    Optional<RenterOnboarding> findByAccountId(String accountId);
}
