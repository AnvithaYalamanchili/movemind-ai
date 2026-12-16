package com.movemind.property_service.controller;

import com.movemind.property_service.dto.request.CreatePropertyRequest;
import com.movemind.property_service.entity.Property;
import com.movemind.property_service.service.PropertyService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/api/v1/properties")
public class PropertyController {
    private final PropertyService propertyService;
    public PropertyController(PropertyService ps){
        this.propertyService=ps;
    }

    @PostMapping
    public ResponseEntity<Property> createProperty(@Valid @RequestBody CreatePropertyRequest request, Authentication auth){
        String providerAccountId=auth.getName();
        Property savedProperty=propertyService.createProperty(request,providerAccountId);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProperty);
    }
    
}
