package com.si4.quickstore.dto.response;

import com.si4.quickstore.domain.entity.Cart;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record CartResponse(
    Long id,
    List<CartItemResponse> items,
    int totalItems,
    BigDecimal totalPrice,
    LocalDateTime updatedAt
) {
    public static CartResponse fromEntity(Cart cart) {
        List<CartItemResponse> itemResponses = cart.getItems().stream()
                .map(CartItemResponse::fromEntity)
                .toList();

        int totalCount = itemResponses.stream()
                .mapToInt(CartItemResponse::quantity)
                .sum();

        BigDecimal totalSum = itemResponses.stream()
                .map(CartItemResponse::subtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CartResponse(
            cart.getId(),
            itemResponses,
            totalCount,
            totalSum,
            cart.getUpdatedAt()
        );
    }
}
