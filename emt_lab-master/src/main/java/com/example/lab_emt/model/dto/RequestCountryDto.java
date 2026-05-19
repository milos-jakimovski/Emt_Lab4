package com.example.lab_emt.model.dto;

import com.example.lab_emt.model.domain.Country;
import jakarta.validation.constraints.NotBlank;

public record RequestCountryDto(
        @NotBlank(message = "Please enter a country name")
        String name,
        @NotBlank(message = "Please enter a continent")
        String continent
) {
    public Country toCountry() {
        Country country = new Country();
        country.setName(name);
        country.setContinent(continent);
        return country;
    }
}
