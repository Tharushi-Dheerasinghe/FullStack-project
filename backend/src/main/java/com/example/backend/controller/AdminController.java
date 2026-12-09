package com.example.electro_card.controller;

import com.example.electro_card.dto.UserProfileResponse;
import com.example.electro_card.model.Role;
import com.example.electro_card.service.StockAlertService;
import com.example.electro_card.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;
    private final StockAlertService stockAlertService;

    @GetMapping("/users")
    public ResponseEntity<List<UserProfileResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/users/{id}/role")
    public ResponseEntity<UserProfileResponse> updateUserRole(
            @PathVariable String id,
            @RequestParam Role role
    ) {
        return ResponseEntity.ok(userService.updateUserRole(id, role));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable String id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/alerts/test")
    public ResponseEntity<String> triggerTestAlert(
            @RequestParam(defaultValue = "test-prod-1") String productId,
            @RequestParam(defaultValue = "Arduino Uno R3") String productName,
            @RequestParam(defaultValue = "2") int currentStock
    ) {
        stockAlertService.checkAndSendLowStockAlert(productId, productName, currentStock);
        return ResponseEntity.ok("Low-stock alert sent to /topic/admin/low-stock");
    }
}