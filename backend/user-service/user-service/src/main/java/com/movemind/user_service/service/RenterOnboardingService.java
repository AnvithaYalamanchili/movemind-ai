
package com.movemind.user_service.service;

import com.movemind.user_service.dto.request.RenterOnboardingRequest;
import com.movemind.user_service.entity.RenterOnboarding;
import com.movemind.user_service.repository.RenterOnboardingRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Optional;

@Service
public class RenterOnboardingService {

    private final RenterOnboardingRepository repository;

    public RenterOnboardingService(RenterOnboardingRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public RenterOnboarding saveOnboarding(
            String accountId,
            RenterOnboardingRequest request) {

        RenterOnboarding onboarding = repository
                .findByAccountId(accountId)
                .orElseGet(RenterOnboarding::new);

        onboarding.setAccountId(accountId);

        // Step 1: About your move
        onboarding.setMovingSituation(request.movingSituation());
        onboarding.setCurrentCity(request.currentCity());
        onboarding.setCurrentState(request.currentState());
        onboarding.setDestinationCountry(request.destinationCountry());
        onboarding.setDestinationState(request.destinationState());
        onboarding.setDestinationCity(request.destinationCity());
        onboarding.setPreferredNeighborhood(request.preferredNeighborhood());
        onboarding.setMoveInDate(request.moveInDate());
        onboarding.setMoveInTimeframe(request.moveInTimeframe());

        // Step 2: Accommodation
        onboarding.setAccommodationType(request.accommodationType());
        onboarding.setBedrooms(request.bedrooms());
        onboarding.setBathrooms(request.bathrooms());
        onboarding.setFurnishingPreference(request.furnishingPreference());

        // Step 3: Budget
        onboarding.setBudgetType(request.budgetType());
        onboarding.setMinimumBudget(request.minimumBudget());
        onboarding.setMaximumBudget(request.maximumBudget());
        onboarding.setUtilitiesPreference(request.utilitiesPreference());

        // Step 4: Lifestyle
        onboarding.setAmenities(request.amenities());
        onboarding.setCommutePreference(request.commutePreference());
        onboarding.setHasPets(request.hasPets());

        // Step 5: Roommate preferences
        onboarding.setRoommateSearchPreference(
                request.roommateSearchPreference());
        onboarding.setRoommateLifestylePreferences(
                request.roommateLifestylePreferences());

        onboarding.setOnboardingCompleted(true);

        return repository.save(onboarding);
    }

    public Optional<RenterOnboarding> getOnboarding(String accountId){
        return repository.findByAccountId(accountId);
    }

}