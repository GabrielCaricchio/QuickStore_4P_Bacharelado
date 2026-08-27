package com.si4.quickstore.service;

import com.si4.quickstore.domain.entity.Favorite;
import com.si4.quickstore.domain.entity.Product;
import com.si4.quickstore.domain.entity.User;
import com.si4.quickstore.dto.response.FavoriteResponse;
import com.si4.quickstore.exception.ResourceNotFoundException;
import com.si4.quickstore.repository.FavoriteRepository;
import com.si4.quickstore.repository.ProductRepository;
import com.si4.quickstore.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public List<FavoriteResponse> getUserFavorites(Long userId) {
        User user = getUser(userId);
        return favoriteRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(FavoriteResponse::fromEntity)
                .toList();
    }

    @Transactional
    public FavoriteResponse addFavorite(Long userId, Long productId) {
        User user = getUser(userId);
        Product product = getProduct(productId);

        if (favoriteRepository.existsByUserAndProduct(user, product)) {
            Favorite existing = favoriteRepository.findByUserAndProduct(user, product).orElseThrow();
            return FavoriteResponse.fromEntity(existing);
        }

        Favorite favorite = Favorite.builder()
                .user(user)
                .product(product)
                .build();

        Favorite saved = favoriteRepository.save(favorite);
        return FavoriteResponse.fromEntity(saved);
    }

    @Transactional
    public void removeFavorite(Long userId, Long productId) {
        User user = getUser(userId);
        Product product = getProduct(productId);
        favoriteRepository.deleteByUserAndProduct(user, product);
    }

    @Transactional(readOnly = true)
    public boolean isFavorite(Long userId, Long productId) {
        User user = getUser(userId);
        Product product = getProduct(productId);
        return favoriteRepository.existsByUserAndProduct(user, product);
    }

    private User getUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado com ID: " + userId));
    }

    private Product getProduct(Long productId) {
        return productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado com ID: " + productId));
    }
}
