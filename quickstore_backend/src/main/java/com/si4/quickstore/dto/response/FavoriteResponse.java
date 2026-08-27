package com.si4.quickstore.dto.response;

import com.si4.quickstore.domain.entity.Favorite;

import java.time.LocalDateTime;

public record FavoriteResponse(
    Long id,
    ProductResponse product,
    LocalDateTime createdAt
) {
    public static FavoriteResponse fromEntity(Favorite favorite) {
        return new FavoriteResponse(
            favorite.getId(),
            ProductResponse.fromEntity(favorite.getProduct()),
            favorite.getCreatedAt()
        );
    }
}
