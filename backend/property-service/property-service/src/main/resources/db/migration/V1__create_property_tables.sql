CREATE TABLE properties (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    provider_account_id CHAR(36),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    property_type VARCHAR(50),
    accommodation_type VARCHAR(100),
    address VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    country VARCHAR(100),
    neighborhood VARCHAR(150),
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    monthly_rent DECIMAL(10,2) NOT NULL,
    bedrooms VARCHAR(30),
    bathrooms VARCHAR(30),
    furnishing_preference VARCHAR(30),
    utilities_included BOOLEAN DEFAULT FALSE,
    pet_friendly BOOLEAN DEFAULT FALSE,
    available_from DATE,
    listing_status VARCHAR(30) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE property_images (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    property_id BIGINT NOT NULL,
    image_url VARCHAR(1000) NOT NULL,
    display_order INT DEFAULT 0,
    CONSTRAINT fk_property_images_property
        FOREIGN KEY (property_id)
        REFERENCES properties(id)
        ON DELETE CASCADE
);

CREATE TABLE property_amenities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    property_id BIGINT NOT NULL,
    amenity_name VARCHAR(100) NOT NULL,
    CONSTRAINT fk_property_amenities_property
        FOREIGN KEY (property_id)
        REFERENCES properties(id)
        ON DELETE CASCADE
);