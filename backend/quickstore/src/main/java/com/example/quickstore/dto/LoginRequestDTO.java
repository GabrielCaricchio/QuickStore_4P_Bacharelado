package com.example.quickstore.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Payload para login de usuário")
public record LoginRequestDTO(
                @Schema(description = "E-mail de acesso do usuário", example = "joao@exemplo.com", requiredMode = Schema.RequiredMode.REQUIRED) String email,

                @Schema(description = "Senha do usuário", example = "Senha123#", requiredMode = Schema.RequiredMode.REQUIRED) String password) {
}