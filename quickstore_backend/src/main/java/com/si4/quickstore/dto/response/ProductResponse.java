package com.si4.quickstore.dto.response;

import com.si4.quickstore.domain.entity.Product;
import com.si4.quickstore.domain.enums.ProductCategory;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductResponse(
    Long id,
    String name,
    String description,
    BigDecimal price,
    Integer stockQuantity,
    ProductCategory category,
    String imageUrl,
    LocalDateTime createdAt
) {
    public static ProductResponse fromEntity(Product product) {
        return new ProductResponse(
            product.getId(),
            product.getName(),
            product.getDescription(),
            product.getPrice(),
            product.getStockQuantity(),
            product.getCategory(),
            product.getImageUrl(),
            product.getCreatedAt()
        );
    }
}
