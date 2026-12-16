
package com.movemind.property_service.dto.request;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record CreatePropertyRequest(

        @NotBlank @Size(max = 200) String title,

        String description,

        String propertyType,

        String accommodationType,

        String address,

        @NotBlank String city,

        String state,

        String country,

        String neighborhood,

        BigDecimal latitude,

        BigDecimal longitude,

        @NotNull @DecimalMin("0.01") BigDecimal monthlyRent,

        String bedrooms,

        String bathrooms,

        String furnishingPreference,

        Boolean utilitiesIncluded,

        Boolean petFriendly,

        LocalDate availableFrom,

        List<String> imageUrls,

        List<String> amenities

) {
}
