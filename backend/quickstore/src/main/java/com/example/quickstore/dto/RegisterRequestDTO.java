package com.example.quickstore.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Payload para registro de novo usuário")
public record RegisterRequestDTO(
                @Schema(description = "Nome completo do usuário", example = "João Silva", requiredMode = Schema.RequiredMode.REQUIRED) String name,

                @Schema(description = "E-mail de cadastro", example = "joao@exemplo.com", requiredMode = Schema.RequiredMode.REQUIRED) String email,

                @Schema(description = "Senha segura do usuário", example = "Senha123#", requiredMode = Schema.RequiredMode.REQUIRED) String password) {
}