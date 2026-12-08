
package com.example.electro_card.service;

import com.example.electro_card.dto.AuthResponse;
import com.example.electro_card.dto.LoginRequest;
import com.example.electro_card.dto.RegisterRequest;
import com.example.electro_card.dto.UserResponse;
import com.example.electro_card.model.Role;
import com.example.electro_card.model.User;
import com.example.electro_card.repository.UserRepository;
import com.example.electro_card.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    // REGISTER
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        // Assign CUSTOMER role by default
        Role assignedRole = Role.CUSTOMER;

        User user = User.builder()
                .fullName(request.getFullname())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(assignedRole)
                .build();

        User savedUser = userRepository.save(user);

        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("role", savedUser.getRole().name());
        extraClaims.put("userId", savedUser.getId());

        String jwtToken = jwtService.generateToken(extraClaims, savedUser);

        return AuthResponse.builder()
                .success(true)
                .token(jwtToken)
                .user(UserResponse.builder()
                        .id(savedUser.getId())
                        .name(savedUser.getFullName())
                        .email(savedUser.getEmail())
                        .role(savedUser.getRole().name().toLowerCase())
                        .build())
                .build();
    }

    // LOGIN
    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("role", user.getRole().name());
        extraClaims.put("userId", user.getId());

        String jwtToken = jwtService.generateToken(extraClaims, user);

        return AuthResponse.builder()
                .success(true)
                .token(jwtToken)
                .user(UserResponse.builder()
                        .id(user.getId())
                        .name(user.getFullName())
                        .email(user.getEmail())
                        .role(user.getRole().name().toLowerCase())
                        .build())
                .build();
    }
}
