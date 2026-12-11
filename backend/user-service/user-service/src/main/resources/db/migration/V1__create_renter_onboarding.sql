
CREATE TABLE renter_onboarding (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    -- Link to the authenticated user
    account_id CHAR(36) NOT NULL UNIQUE,

    -- Step 1: About your move
    moving_situation VARCHAR(50),
    current_city VARCHAR(100),
    current_state VARCHAR(100),
    destination_country VARCHAR(100),
    destination_state VARCHAR(100),
    destination_city VARCHAR(100),
    preferred_neighborhood VARCHAR(150),
    move_in_date DATE,
    move_in_timeframe VARCHAR(50),

    -- Step 2: Accommodation
    accommodation_type VARCHAR(100),
    bedrooms VARCHAR(30),
    bathrooms VARCHAR(30),
    furnishing_preference VARCHAR(30),

    -- Step 3: Budget
    budget_type VARCHAR(50),
    minimum_budget DECIMAL(10, 2),
    maximum_budget DECIMAL(10, 2),
    utilities_preference VARCHAR(50),

    -- Step 4: Lifestyle
    amenities JSON,
    commute_preference VARCHAR(100),
    has_pets VARCHAR(30),

    -- Step 5: Roommate preferences
    roommate_search_preference VARCHAR(50),
    roommate_lifestyle_preferences JSON,

    -- Onboarding status
    onboarding_completed BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);