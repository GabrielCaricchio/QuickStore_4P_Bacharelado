package com.example.quickstore.controllers;

import com.example.quickstore.domain.product.Product;
import com.example.quickstore.infraestructure.openapi.OpenApiConfig;
import com.example.quickstore.repositories.ProductRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
@Tag(name = "Produtos", description = "Endpoints para consulta e cadastro de produtos")
public class ProductController {

        private final ProductRepository productRepository;

        @Operation(summary = "Listar produtos", description = "Recupera a lista de produtos cadastrados. Permite filtrar opcionalmente por nome ou por categoria.")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Lista de produtos obtida com sucesso", content = @Content(mediaType = "application/json", array = @ArraySchema(schema = @Schema(implementation = Product.class))))
        })
        @GetMapping
        public ResponseEntity<List<Product>> getAllProducts(
                        @Parameter(description = "Termo de busca aplicado ao nome do produto (busca parcial sem distinção de maiúsculas)", example = "Fone") @RequestParam(required = false) String search,
                        @Parameter(description = "Categoria para filtragem dos produtos", example = "Eletrônicos") @RequestParam(required = false) String category) {
                if (search != null && !search.trim().isEmpty()) {
                        return ResponseEntity.ok(productRepository.findByNameContainingIgnoreCase(search.trim()));
                }
                if (category != null && !category.trim().isEmpty()) {
                        return ResponseEntity.ok(productRepository.findByCategoryIgnoreCase(category.trim()));
                }
                return ResponseEntity.ok(productRepository.findAll());
        }

        @Operation(summary = "Buscar produto por ID", description = "Recupera os detalhes de um produto específico através do seu ID.")
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Produto encontrado", content = @Content(mediaType = "application/json", schema = @Schema(implementation = Product.class))),
                        @ApiResponse(responseCode = "404", description = "Produto não encontrado", content = @Content)
        })
        @GetMapping("/{id}")
        public ResponseEntity<Product> getProductById(
                        @Parameter(description = "Identificador numérico do produto", example = "1", required = true) @PathVariable Long id) {
                return productRepository.findById(id)
                                .map(ResponseEntity::ok)
                                .orElse(ResponseEntity.notFound().build());
        }

        @Operation(summary = "Cadastrar produto", description = "Cadastra um novo produto no catálogo. Requer autenticação com Bearer Token JWT.", security = @SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_KEY))
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Produto cadastrado com sucesso", content = @Content(mediaType = "application/json", schema = @Schema(implementation = Product.class))),
                        @ApiResponse(responseCode = "403", description = "Acesso negado / Token JWT ausente ou inválido", content = @Content)
        })
        @PostMapping
        public ResponseEntity<Product> createProduct(@RequestBody Product product) {
                Product saved = productRepository.save(product);
                return ResponseEntity.ok(saved);
        }
}
