
package com.movemind.user_service.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "renter_onboarding")
public class RenterOnboarding {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "account_id", nullable = false, unique = true)
    private String accountId;

    // Step 1: About your move
    @Column(name = "moving_situation")
    private String movingSituation;

    @Column(name = "current_city")
    private String currentCity;

    @Column(name = "current_state")
    private String currentState;

    @Column(name = "destination_country")
    private String destinationCountry;

    @Column(name = "destination_state")
    private String destinationState;

    @Column(name = "destination_city")
    private String destinationCity;

    @Column(name = "preferred_neighborhood")
    private String preferredNeighborhood;

    @Column(name = "move_in_date")
    private LocalDate moveInDate;

    @Column(name = "move_in_timeframe")
    private String moveInTimeframe;

    // Step 2: Accommodation
    @Column(name = "accommodation_type")
    private String accommodationType;

    private String bedrooms;
    private String bathrooms;

    @Column(name = "furnishing_preference")
    private String furnishingPreference;

    // Step 3: Budget
    @Column(name = "budget_type")
    private String budgetType;

    @Column(name = "minimum_budget")
    private BigDecimal minimumBudget;

    @Column(name = "maximum_budget")
    private BigDecimal maximumBudget;

    @Column(name = "utilities_preference")
    private String utilitiesPreference;

    // Step 4: Lifestyle
    @JdbcTypeCode(SqlTypes.JSON)
    private List<String> amenities;

    @Column(name = "commute_preference")
    private String commutePreference;

    @Column(name = "has_pets")
    private String hasPets;

    // Step 5: Roommate preferences
    @Column(name = "roommate_search_preference")
    private String roommateSearchPreference;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "roommate_lifestyle_preferences")
    private List<String> roommateLifestylePreferences;

    // Onboarding status
    @Column(name = "onboarding_completed")
    private boolean onboardingCompleted = false;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public RenterOnboarding() {
    }

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getAccountId() {
        return accountId;
    }

    public void setAccountId(String accountId) {
        this.accountId = accountId;
    }

    public String getMovingSituation() {
        return movingSituation;
    }

    public void setMovingSituation(String movingSituation) {
        this.movingSituation = movingSituation;
    }

    public String getCurrentCity() {
        return currentCity;
    }

    public void setCurrentCity(String currentCity) {
        this.currentCity = currentCity;
    }

    public String getCurrentState() {
        return currentState;
    }

    public void setCurrentState(String currentState) {
        this.currentState = currentState;
    }

    public String getDestinationCountry() {
        return destinationCountry;
    }

    public void setDestinationCountry(String destinationCountry) {
        this.destinationCountry = destinationCountry;
    }

    public String getDestinationState() {
        return destinationState;
    }

    public void setDestinationState(String destinationState) {
        this.destinationState = destinationState;
    }

    public String getDestinationCity() {
        return destinationCity;
    }

    public void setDestinationCity(String destinationCity) {
        this.destinationCity = destinationCity;
    }

    public String getPreferredNeighborhood() {
        return preferredNeighborhood;
    }

    public void setPreferredNeighborhood(String preferredNeighborhood) {
        this.preferredNeighborhood = preferredNeighborhood;
    }

    public LocalDate getMoveInDate() {
        return moveInDate;
    }

    public void setMoveInDate(LocalDate moveInDate) {
        this.moveInDate = moveInDate;
    }

    public String getMoveInTimeframe() {
        return moveInTimeframe;
    }

    public void setMoveInTimeframe(String moveInTimeframe) {
        this.moveInTimeframe = moveInTimeframe;
    }

    public String getAccommodationType() {
        return accommodationType;
    }

    public void setAccommodationType(String accommodationType) {
        this.accommodationType = accommodationType;
    }

    public String getBedrooms() {
        return bedrooms;
    }

    public void setBedrooms(String bedrooms) {
        this.bedrooms = bedrooms;
    }

    public String getBathrooms() {
        return bathrooms;
    }

    public void setBathrooms(String bathrooms) {
        this.bathrooms = bathrooms;
    }

    public String getFurnishingPreference() {
        return furnishingPreference;
    }

    public void setFurnishingPreference(String furnishingPreference) {
        this.furnishingPreference = furnishingPreference;
    }

    public String getBudgetType() {
        return budgetType;
    }

    public void setBudgetType(String budgetType) {
        this.budgetType = budgetType;
    }

    public BigDecimal getMinimumBudget() {
        return minimumBudget;
    }

    public void setMinimumBudget(BigDecimal minimumBudget) {
        this.minimumBudget = minimumBudget;
    }

    public BigDecimal getMaximumBudget() {
        return maximumBudget;
    }

    public void setMaximumBudget(BigDecimal maximumBudget) {
        this.maximumBudget = maximumBudget;
    }

    public String getUtilitiesPreference() {
        return utilitiesPreference;
    }

    public void setUtilitiesPreference(String utilitiesPreference) {
        this.utilitiesPreference = utilitiesPreference;
    }

    public List<String> getAmenities() {
        return amenities;
    }

    public void setAmenities(List<String> amenities) {
        this.amenities = amenities;
    }

    public String getCommutePreference() {
        return commutePreference;
    }

    public void setCommutePreference(String commutePreference) {
        this.commutePreference = commutePreference;
    }

    public String getHasPets() {
        return hasPets;
    }

    public void setHasPets(String hasPets) {
        this.hasPets = hasPets;
    }

    public String getRoommateSearchPreference() {
        return roommateSearchPreference;
    }

    public void setRoommateSearchPreference(String roommateSearchPreference) {
        this.roommateSearchPreference = roommateSearchPreference;
    }

    public List<String> getRoommateLifestylePreferences() {
        return roommateLifestylePreferences;
    }

    public void setRoommateLifestylePreferences(List<String> roommateLifestylePreferences) {
        this.roommateLifestylePreferences = roommateLifestylePreferences;
    }

    public boolean isOnboardingCompleted() {
        return onboardingCompleted;
    }

    public void setOnboardingCompleted(boolean onboardingCompleted) {
        this.onboardingCompleted = onboardingCompleted;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
