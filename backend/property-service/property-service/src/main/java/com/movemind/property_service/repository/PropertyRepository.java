
package com.movemind.property_service.repository;

import com.movemind.property_service.entity.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {

    List<Property> findByCityIgnoreCase(String city);

    List<Property> findByCityIgnoreCaseAndListingStatus(
            String city,
            String listingStatus);

    List<Property> findByNeighborhoodIgnoreCase(String neighborhood);
}
