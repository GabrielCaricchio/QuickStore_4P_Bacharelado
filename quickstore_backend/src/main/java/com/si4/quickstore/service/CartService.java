package com.si4.quickstore.service;

import com.si4.quickstore.domain.entity.Cart;
import com.si4.quickstore.domain.entity.CartItem;
import com.si4.quickstore.domain.entity.Product;
import com.si4.quickstore.domain.entity.User;
import com.si4.quickstore.dto.response.CartResponse;
import com.si4.quickstore.exception.BusinessException;
import com.si4.quickstore.exception.ResourceNotFoundException;
import com.si4.quickstore.repository.CartItemRepository;
import com.si4.quickstore.repository.CartRepository;
import com.si4.quickstore.repository.ProductRepository;
import com.si4.quickstore.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Transactional
    public CartResponse getOrCreateCart(Long userId) {
        Cart cart = findOrCreateCartEntity(userId);
        return CartResponse.fromEntity(cart);
    }

    @Transactional
    public CartResponse addItemToCart(Long userId, Long productId, Integer quantity) {
        if (quantity == null || quantity <= 0) {
            throw new BusinessException("A quantidade deve ser maior que zero.");
        }

        Cart cart = findOrCreateCartEntity(userId);
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado com ID: " + productId));

        if (product.getStockQuantity() < quantity) {
            throw new BusinessException("Quantidade solicitada excede o estoque disponível.");
        }

        Optional<CartItem> existingItemOpt = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst();

        if (existingItemOpt.isPresent()) {
            CartItem item = existingItemOpt.get();
            int newQuantity = item.getQuantity() + quantity;
            if (product.getStockQuantity() < newQuantity) {
                throw new BusinessException("Quantidade total excede o estoque disponível.");
            }
            item.setQuantity(newQuantity);
            item.setUnitPrice(product.getPrice());
        } else {
            CartItem newItem = CartItem.builder()
                    .cart(cart)
                    .product(product)
                    .quantity(quantity)
                    .unitPrice(product.getPrice())
                    .build();
            cart.getItems().add(newItem);
        }

        Cart saved = cartRepository.save(cart);
        return CartResponse.fromEntity(saved);
    }

    @Transactional
    public CartResponse updateItemQuantity(Long userId, Long itemId, Integer quantity) {
        Cart cart = findOrCreateCartEntity(userId);

        CartItem item = cart.getItems().stream()
                .filter(i -> i.getId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Item do carrinho não encontrado com ID: " + itemId));

        if (quantity <= 0) {
            cart.getItems().remove(item);
            cartItemRepository.delete(item);
        } else {
            if (item.getProduct().getStockQuantity() < quantity) {
                throw new BusinessException("Quantidade solicitada excede o estoque disponível.");
            }
            item.setQuantity(quantity);
            item.setUnitPrice(item.getProduct().getPrice());
        }

        Cart saved = cartRepository.save(cart);
        return CartResponse.fromEntity(saved);
    }

    @Transactional
    public CartResponse removeItem(Long userId, Long itemId) {
        Cart cart = findOrCreateCartEntity(userId);

        CartItem item = cart.getItems().stream()
                .filter(i -> i.getId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Item do carrinho não encontrado com ID: " + itemId));

        cart.getItems().remove(item);
        cartItemRepository.delete(item);

        Cart saved = cartRepository.save(cart);
        return CartResponse.fromEntity(saved);
    }

    @Transactional
    public CartResponse clearCart(Long userId) {
        Cart cart = findOrCreateCartEntity(userId);
        cart.getItems().clear();
        Cart saved = cartRepository.save(cart);
        return CartResponse.fromEntity(saved);
    }

    private Cart findOrCreateCartEntity(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado com ID: " + userId));

        return cartRepository.findByUser(user)
                .orElseGet(() -> {
                    Cart newCart = Cart.builder()
                            .user(user)
                            .build();
                    return cartRepository.save(newCart);
                });
    }
}
