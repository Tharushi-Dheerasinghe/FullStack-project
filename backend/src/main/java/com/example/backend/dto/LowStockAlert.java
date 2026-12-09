package com.example.electro_card.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class LowStockAlert {
    private String productId;
    private String productName;
    private int currentStock;
    private int threshold;
    private String message;
    private LocalDateTime timestamp;
}