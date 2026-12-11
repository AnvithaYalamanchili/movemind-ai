package com.movemind.user_service.dto.request;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record RenterOnboardingRequest(

        // Step 1: About your move
        String movingSituation,
        String currentCity,
        String currentState,
        String destinationCountry,
        String destinationState,
        String destinationCity,
        String preferredNeighborhood,
        LocalDate moveInDate,
        String moveInTimeframe,

        // Step 2: Accommodation
        String accommodationType,
        String bedrooms,
        String bathrooms,
        String furnishingPreference,

        // Step 3: Budget
        String budgetType,
        BigDecimal minimumBudget,
        BigDecimal maximumBudget,
        String utilitiesPreference,

        // Step 4: Lifestyle
        List<String> amenities,
        String commutePreference,
        String hasPets,

        // Step 5: Roommate preferences
        String roommateSearchPreference,
        List<String> roommateLifestylePreferences

) {
}
