package com.si4.quickstore.controller;

import com.si4.quickstore.config.AuthHelper;
import com.si4.quickstore.dto.request.CartItemRequest;
import com.si4.quickstore.dto.response.ApiResponse;
import com.si4.quickstore.dto.response.CartResponse;
import com.si4.quickstore.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@Tag(name = "Carrinho de Compras", description = "Endpoints para gerenciamento de itens no carrinho de compras")
public class CartController {

    private final CartService cartService;
    private final AuthHelper authHelper;

    @GetMapping
    @Operation(summary = "Obter itens do carrinho do usuário autenticado")
    public ResponseEntity<ApiResponse<CartResponse>> getCart(HttpServletRequest request) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        CartResponse cart = cartService.getOrCreateCart(userId);
        return ResponseEntity.ok(ApiResponse.success(cart));
    }

    @PostMapping("/items")
    @Operation(summary = "Adicionar produto ao carrinho")
    public ResponseEntity<ApiResponse<CartResponse>> addItem(
            @Valid @RequestBody CartItemRequest itemRequest,
            HttpServletRequest request
    ) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        CartResponse cart = cartService.addItemToCart(userId, itemRequest.productId(), itemRequest.quantity());
        return ResponseEntity.ok(ApiResponse.success("Item adicionado ao carrinho", cart));
    }

    @PutMapping("/items/{itemId}")
    @Operation(summary = "Atualizar quantidade de um item no carrinho")
    public ResponseEntity<ApiResponse<CartResponse>> updateItemQuantity(
            @PathVariable Long itemId,
            @RequestParam Integer quantity,
            HttpServletRequest request
    ) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        CartResponse cart = cartService.updateItemQuantity(userId, itemId, quantity);
        return ResponseEntity.ok(ApiResponse.success("Quantidade atualizada com sucesso", cart));
    }

    @DeleteMapping("/items/{itemId}")
    @Operation(summary = "Remover um item do carrinho")
    public ResponseEntity<ApiResponse<CartResponse>> removeItem(
            @PathVariable Long itemId,
            HttpServletRequest request
    ) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        CartResponse cart = cartService.removeItem(userId, itemId);
        return ResponseEntity.ok(ApiResponse.success("Item removido do carrinho", cart));
    }

    @DeleteMapping
    @Operation(summary = "Limpar todos os itens do carrinho")
    public ResponseEntity<ApiResponse<CartResponse>> clearCart(HttpServletRequest request) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        CartResponse cart = cartService.clearCart(userId);
        return ResponseEntity.ok(ApiResponse.success("Carrinho limpo com sucesso", cart));
    }
}
