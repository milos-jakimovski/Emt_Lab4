package com.example.lab_emt.model.dto;

import com.example.lab_emt.model.domain.Country;
import com.example.lab_emt.model.domain.Host;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record RequestHostDto(
        @NotBlank(message = "Please enter a name")
        String name,
        @NotBlank(message = "Please enter a surname")
        String surname,
        @NotNull(message = "Please provide a country id")
        Long countryId
) {
    public Host toHost(Country country) {
        Host host = new Host();
        host.setName(name);
        host.setSurname(surname);
        host.setCountry(country);
        return host;
    }
}
