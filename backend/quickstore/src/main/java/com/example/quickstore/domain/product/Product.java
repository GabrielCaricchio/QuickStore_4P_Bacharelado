package com.example.quickstore.domain.product;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "products")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Schema(description = "Entidade de produto do catálogo QuickStore")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Identificador único do produto (gerado automaticamente)", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @Column(nullable = false)
    @Schema(description = "Nome comercial do produto", example = "Fone Bluetooth Pro Wireless", requiredMode = Schema.RequiredMode.REQUIRED)
    private String name;

    @Column(nullable = false)
    @Schema(description = "Preço de venda do produto", example = "89.90", requiredMode = Schema.RequiredMode.REQUIRED)
    private Double price;

    @Column(columnDefinition = "TEXT")
    @Schema(description = "Descrição detalhada do produto", example = "Fone de ouvido Bluetooth sem fio com cancelamento de ruído passivo e bateria de até 20 horas.")
    private String description;

    @Schema(description = "Categoria do produto para filtros e agrupamentos", example = "Eletrônicos")
    private String category;

    @Schema(description = "URL ou caminho da imagem do produto", example = "/fone.jpg")
    private String imageUrl;

    @Schema(description = "Classificação média dos clientes (0.0 a 5.0)", example = "4.8")
    private Double rating;

    @Schema(description = "Total de avaliações recebidas", example = "128")
    private Integer reviewsCount;
}
