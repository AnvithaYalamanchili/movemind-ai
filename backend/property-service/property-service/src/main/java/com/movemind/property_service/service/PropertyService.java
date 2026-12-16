package com.movemind.property_service.service;

import com.movemind.property_service.dto.request.CreatePropertyRequest;
import com.movemind.property_service.entity.Property;
import com.movemind.property_service.entity.PropertyAmenity;
import com.movemind.property_service.entity.PropertyImage;
import com.movemind.property_service.repository.PropertyAmenityRepository;
import com.movemind.property_service.repository.PropertyImageRepository;
import com.movemind.property_service.repository.PropertyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PropertyService {
    private final PropertyRepository pr;
    private final PropertyImageRepository pir;
    private final PropertyAmenityRepository par;

    public PropertyService(PropertyRepository pr, PropertyImageRepository pir, PropertyAmenityRepository par){
        this.pr=pr;
        this.pir=pir;
        this.par=par;
    }

    @Transactional
    public Property createProperty(CreatePropertyRequest request, String providerAccountId){
        Property property=new Property();
        property.setProviderAccountId(providerAccountId);
        property.setTitle(request.title());
        property.setDescription(request.description());
        property.setPropertyType(request.propertyType());
        property.setAccommodationType(request.accommodationType());
        property.setAddress(request.address());
        property.setCity(request.city());
        property.setState(request.state());
        property.setCountry(request.country());
        property.setNeighborhood(request.neighborhood());
        property.setLatitude(request.latitude());
        property.setLongitude(request.longitude());
        property.setMonthlyRent(request.monthlyRent());
        property.setBedrooms(request.bedrooms());
        property.setFurnishingPreference(request.furnishingPreference());
        property.setUtilitiesIncluded(request.utilitiesIncluded() != null && request.utilitiesIncluded());
        property.setPetFriendly(request.petFriendly()!=null && request.petFriendly());
        property.setAvailableFrom(request.availableFrom());
        property.setListingStatus("ACTIVE");

        Property savedProperty=pr.save(property);

        if(request.imageUrls()!=null){
            for(int i=0;i<request.imageUrls().size();i++){
                PropertyImage image=new PropertyImage();
                image.setProperty(savedProperty);
                image.setImageUrl(request.imageUrls().get(i));
                image.setDisplayOrder(i);
                pir.save(image);
            }
        }

        if(request.amenities()!=null){
            for(String amenityName: request.amenities()){
                if(amenityName!=null && !amenityName.isBlank()){
                    PropertyAmenity amenity=new PropertyAmenity();
                    amenity.setProperty(savedProperty);
                    amenity.setAmenityName(amenityName.trim());
                    par.save(amenity);
                }
            }
        }
        return savedProperty;
    }

}
