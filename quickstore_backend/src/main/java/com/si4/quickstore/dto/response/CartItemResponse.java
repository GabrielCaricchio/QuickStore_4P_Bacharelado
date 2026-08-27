package com.si4.quickstore.dto.response;

import com.si4.quickstore.domain.entity.CartItem;

import java.math.BigDecimal;

public record CartItemResponse(
    Long id,
    Long productId,
    String productName,
    BigDecimal unitPrice,
    String productImageUrl,
    Integer quantity,
    BigDecimal subtotal
) {
    public static CartItemResponse fromEntity(CartItem item) {
        return new CartItemResponse(
            item.getId(),
            item.getProduct().getId(),
            item.getProduct().getName(),
            item.getUnitPrice(),
            item.getProduct().getImageUrl(),
            item.getQuantity(),
            item.getSubtotal()
        );
    }
}
