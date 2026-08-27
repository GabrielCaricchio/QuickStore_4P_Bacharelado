package com.si4.quickstore.controller;

import com.si4.quickstore.config.AuthHelper;
import com.si4.quickstore.dto.response.ApiResponse;
import com.si4.quickstore.dto.response.FavoriteResponse;
import com.si4.quickstore.service.FavoriteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
@Tag(name = "Favoritos", description = "Endpoints para gerenciamento de produtos favoritos do usuário")
public class FavoriteController {

    private final FavoriteService favoriteService;
    private final AuthHelper authHelper;

    @GetMapping
    @Operation(summary = "Listar favoritos do usuário autenticado")
    public ResponseEntity<ApiResponse<List<FavoriteResponse>>> getFavorites(HttpServletRequest request) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        List<FavoriteResponse> favorites = favoriteService.getUserFavorites(userId);
        return ResponseEntity.ok(ApiResponse.success(favorites));
    }

    @PostMapping("/{productId}")
    @Operation(summary = "Adicionar produto aos favoritos")
    public ResponseEntity<ApiResponse<FavoriteResponse>> addFavorite(
            @PathVariable Long productId,
            HttpServletRequest request
    ) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        FavoriteResponse favorite = favoriteService.addFavorite(userId, productId);
        return ResponseEntity.ok(ApiResponse.success("Produto adicionado aos favoritos", favorite));
    }

    @DeleteMapping("/{productId}")
    @Operation(summary = "Remover produto dos favoritos")
    public ResponseEntity<ApiResponse<Void>> removeFavorite(
            @PathVariable Long productId,
            HttpServletRequest request
    ) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        favoriteService.removeFavorite(userId, productId);
        return ResponseEntity.ok(ApiResponse.success("Produto removido dos favoritos", null));
    }

    @GetMapping("/check/{productId}")
    @Operation(summary = "Verificar se produto está favoritado")
    public ResponseEntity<ApiResponse<Boolean>> checkFavorite(
            @PathVariable Long productId,
            HttpServletRequest request
    ) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        boolean isFav = favoriteService.isFavorite(userId, productId);
        return ResponseEntity.ok(ApiResponse.success(isFav));
    }
}
