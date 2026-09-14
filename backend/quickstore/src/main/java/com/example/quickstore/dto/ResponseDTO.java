package com.example.quickstore.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Resposta de autenticação contendo o nome do usuário e o token JWT")
public record ResponseDTO(
                @Schema(description = "Nome do usuário autenticado", example = "João Silva") String name,

                @Schema(description = "Token JWT de autenticação para uso no cabeçalho Authorization (Bearer <token>)", example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...") String token) {
}
