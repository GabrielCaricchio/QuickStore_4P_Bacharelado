package com.example.quickstore.controllers;

import com.example.quickstore.domain.user.User;
import com.example.quickstore.infraestructure.openapi.OpenApiConfig;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/user")
@Tag(name = "Usuário", description = "Endpoints para consulta do usuário autenticado")
public class UserController {

        @Operation(summary = "Obter perfil do usuário autenticado", description = "Retorna os dados do usuário atualmente autenticado a partir do Bearer Token JWT.", security = @SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_KEY))
        @ApiResponses(value = {
                        @ApiResponse(responseCode = "200", description = "Dados do usuário obtidos com sucesso", content = @Content(mediaType = "application/json", examples = @ExampleObject(value = "{\"id\": \"c6a7e02e-4b21-4d32-9012-e7f017cfca71\", \"name\": \"João Silva\", \"email\": \"joao@exemplo.com\", \"message\": \"sucesso!\"}"))),
                        @ApiResponse(responseCode = "403", description = "Acesso negado / Token JWT inválido ou ausente", content = @Content)
        })
        @GetMapping
        public ResponseEntity<?> getUser(@AuthenticationPrincipal User user) {
                if (user != null) {
                        return ResponseEntity.ok(Map.of(
                                        "id", user.getId(),
                                        "name", user.getName(),
                                        "email", user.getEmail(),
                                        "message", "sucesso!"));
                }
                return ResponseEntity.ok(Map.of("message", "sucesso!"));
        }
}