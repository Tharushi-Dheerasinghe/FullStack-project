package com.example.electro_card.dto;

import com.example.electro_card.model.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserProfileResponse {
    private String id;
    private String fullName;
    private String email;
    private String phone;
    private String address;
    private Role role;
}