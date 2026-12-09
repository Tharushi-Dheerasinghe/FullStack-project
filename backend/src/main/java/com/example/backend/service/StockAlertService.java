package com.example.electro_card.service;

import com.example.electro_card.dto.LowStockAlert;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class StockAlertService {

    private static final int DEFAULT_LOW_STOCK_THRESHOLD = 5;
    private final SimpMessagingTemplate messagingTemplate;

    public void checkAndSendLowStockAlert(String productId, String productName, int currentStock) {
        if (currentStock <= DEFAULT_LOW_STOCK_THRESHOLD) {
            LowStockAlert alert = LowStockAlert.builder()
                    .productId(productId)
                    .productName(productName)
                    .currentStock(currentStock)
                    .threshold(DEFAULT_LOW_STOCK_THRESHOLD)
                    .message("Low stock alert: " + productName + " has only " + currentStock + " item(s) left.")
                    .timestamp(LocalDateTime.now())
                    .build();

            messagingTemplate.convertAndSend("/topic/admin/low-stock", alert);
        }
    }
}