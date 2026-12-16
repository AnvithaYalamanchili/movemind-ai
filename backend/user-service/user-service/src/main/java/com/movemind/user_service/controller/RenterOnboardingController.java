package com.movemind.user_service.controller;

import com.movemind.user_service.dto.request.RenterOnboardingRequest;
import com.movemind.user_service.entity.RenterOnboarding;
import com.movemind.user_service.service.RenterOnboardingService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/users/onboarding")
public class RenterOnboardingController {
    private final RenterOnboardingService onboardingService;

    public RenterOnboardingController(RenterOnboardingService onboardingService){
        this.onboardingService=onboardingService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> saveOnboarding(@RequestBody RenterOnboardingRequest request, Authentication authentication)
    {
        String accountId=authentication.getName();
        RenterOnboarding saved=onboardingService.saveOnboarding(accountId, request);
        return ResponseEntity.ok(Map.of(
                "message","Renter onboarding saved successfully",
                "onboardingId", saved.getId(),
                "onboardingCompleted",saved.isOnboardingCompleted()
        ));
    }

    @GetMapping
    public ResponseEntity<Object> getOnboarding(Authentication auth)
    {
        String accountId=auth.getName();
        Optional<RenterOnboarding> result=onboardingService.getOnboarding(accountId);
        if(result.isPresent()){
            return ResponseEntity.ok(result.get());
        }   
        return ResponseEntity.ok(Map.of("onboardingCompleted",false));
    }

}
