package com.si4.quickstore.service;

import com.si4.quickstore.domain.entity.Product;
import com.si4.quickstore.domain.enums.ProductCategory;
import com.si4.quickstore.dto.response.ProductResponse;
import com.si4.quickstore.exception.ResourceNotFoundException;
import com.si4.quickstore.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public List<ProductResponse> getAllProducts(String search, ProductCategory category) {
        List<Product> products;

        if (search != null && !search.trim().isEmpty() && category != null) {
            products = productRepository.searchProductsWithCategory(search.trim(), category);
        } else if (search != null && !search.trim().isEmpty()) {
            products = productRepository.searchProducts(search.trim());
        } else if (category != null) {
            products = productRepository.findByCategory(category);
        } else {
            products = productRepository.findAll();
        }

        return products.stream()
                .map(ProductResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produto não encontrado com ID: " + id));
        return ProductResponse.fromEntity(product);
    }

    public List<String> getAllCategories() {
        return Arrays.stream(ProductCategory.values())
                .map(Enum::name)
                .toList();
    }
}
