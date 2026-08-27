package com.si4.quickstore.config;

import com.si4.quickstore.domain.entity.Cart;
import com.si4.quickstore.domain.entity.Product;
import com.si4.quickstore.domain.entity.User;
import com.si4.quickstore.domain.enums.ProductCategory;
import com.si4.quickstore.domain.enums.Role;
import com.si4.quickstore.repository.CartRepository;
import com.si4.quickstore.repository.ProductRepository;
import com.si4.quickstore.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

/**
 * Inicializador de dados para pré-popular o banco de dados caso esteja vazio.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CartRepository cartRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedUsers();
        seedProducts();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            log.info("Populando usuários iniciais de teste...");

            User testUser = User.builder()
                    .name("Cliente Teste")
                    .email("cliente@quickstore.com")
                    .password(passwordEncoder.encode("123456"))
                    .role(Role.ROLE_USER)
                    .build();
            User savedUser = userRepository.save(testUser);

            Cart cart = Cart.builder().user(savedUser).build();
            cartRepository.save(cart);

            User adminUser = User.builder()
                    .name("Administrador")
                    .email("admin@quickstore.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ROLE_ADMIN)
                    .build();
            User savedAdmin = userRepository.save(adminUser);
            Cart adminCart = Cart.builder().user(savedAdmin).build();
            cartRepository.save(adminCart);

            log.info("Usuários criados com sucesso: cliente@quickstore.com (senha: 123456)");
        }
    }

    private void seedProducts() {
        if (productRepository.count() == 0) {
            log.info("Populando catálogo de produtos...");

            List<Product> products = List.of(
                    Product.builder()
                            .name("Smartphone Galaxy S24 Ultra 256GB")
                            .description("Smartphone Samsung Galaxy S24 Ultra com tela AMOLED de 6.8'', câmera de 200MP e IA integrada.")
                            .price(new BigDecimal("5999.00"))
                            .stockQuantity(15)
                            .category(ProductCategory.SMARTPHONES)
                            .imageUrl("https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80")
                            .build(),

                    Product.builder()
                            .name("iPhone 15 Pro 128GB Titânio")
                            .description("Apple iPhone 15 Pro com chip A17 Pro, acabamento em titânio e sistema de câmeras profissional.")
                            .price(new BigDecimal("6899.00"))
                            .stockQuantity(10)
                            .category(ProductCategory.SMARTPHONES)
                            .imageUrl("https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80")
                            .build(),

                    Product.builder()
                            .name("Notebook Gamer Dell G15 RTX 4050")
                            .description("Notebook Dell G15 com processador Intel Core i7 13ª Geração, 16GB RAM, SSD 512GB e placa RTX 4050.")
                            .price(new BigDecimal("5499.00"))
                            .stockQuantity(8)
                            .category(ProductCategory.INFORMATICA)
                            .imageUrl("https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80")
                            .build(),

                    Product.builder()
                            .name("MacBook Air M2 13.6'' 8GB 256GB")
                            .description("Design ultrafino, bateria com até 18 horas de duração e tela Liquid Retina vibrante.")
                            .price(new BigDecimal("7299.00"))
                            .stockQuantity(12)
                            .category(ProductCategory.INFORMATICA)
                            .imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80")
                            .build(),

                    Product.builder()
                            .name("Console PlayStation 5 Slim 1TB")
                            .description("Console Sony PS5 Slim com suporte a Ray Tracing, 4K 120Hz e controle sem fio DualSense.")
                            .price(new BigDecimal("3499.00"))
                            .stockQuantity(20)
                            .category(ProductCategory.GAMES)
                            .imageUrl("https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80")
                            .build(),

                    Product.builder()
                            .name("Fone de Ouvido Sony WH-1000XM5 Bluetooth")
                            .description("Headphone premium com o melhor cancelamento de ruído ativo do mercado e áudio Hi-Res.")
                            .price(new BigDecimal("1999.00"))
                            .stockQuantity(25)
                            .category(ProductCategory.ELETRONICOS)
                            .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80")
                            .build(),

                    Product.builder()
                            .name("Smart TV 55'' 4K UHD Crystal")
                            .description("Televisor Smart 4K com processador Crystal, HDR10+, comando de voz e Gaming Hub.")
                            .price(new BigDecimal("2499.00"))
                            .stockQuantity(14)
                            .category(ProductCategory.ELETRONICOS)
                            .imageUrl("https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80")
                            .build(),

                    Product.builder()
                            .name("Cadeira Ergonômica Presidente")
                            .description("Cadeira de escritório com suporte lombar ajustável, braços 3D e revestimento em Mesh respirável.")
                            .price(new BigDecimal("899.00"))
                            .stockQuantity(30)
                            .category(ProductCategory.CASA_MOVEIS)
                            .imageUrl("https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80")
                            .build()
            );

            productRepository.saveAll(products);
            log.info("Catálogo inicial com {} produtos inserido com sucesso!", products.size());
        } else {
            // Corrige automaticamente imagens de produtos legadas/quebradas no banco existente
            productRepository.findAll().stream()
                    .filter(p -> p.getImageUrl() != null && p.getImageUrl().contains("photo-1580481077195"))
                    .forEach(p -> {
                        p.setImageUrl("https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80");
                        productRepository.save(p);
                        log.info("Imagem do produto '{}' atualizada para URL válida.", p.getName());
                    });
        }
    }
}
