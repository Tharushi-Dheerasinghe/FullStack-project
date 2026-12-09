package com.example.electro_card.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AuthorizationTestController {

    @GetMapping("/admin/test")
    public ResponseEntity<String> adminTest() {
        return ResponseEntity.ok("Admin Access Successful!");
    }

    @GetMapping("/customer/test")
    public ResponseEntity<String> customerTest() {
        return ResponseEntity.ok("Customer Access Successful!");
    }
}

