package com.si4.quickstore.controller;

import com.si4.quickstore.config.AuthHelper;
import com.si4.quickstore.dto.request.LoginRequest;
import com.si4.quickstore.dto.request.RegisterRequest;
import com.si4.quickstore.dto.response.ApiResponse;
import com.si4.quickstore.dto.response.AuthResponse;
import com.si4.quickstore.dto.response.UserResponse;
import com.si4.quickstore.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticação", description = "Endpoints para registro, login e verificação de perfil de usuário")
public class AuthController {

    private final AuthService authService;
    private final AuthHelper authHelper;

    @PostMapping("/register")
    @Operation(summary = "Cadastrar novo usuário")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Usuário cadastrado com sucesso", response));
    }

    @PostMapping("/login")
    @Operation(summary = "Realizar login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login realizado com sucesso", response));
    }

    @GetMapping("/me")
    @Operation(summary = "Obter dados do usuário autenticado")
    public ResponseEntity<ApiResponse<UserResponse>> getProfile(HttpServletRequest request) {
        Long userId = authHelper.getAuthenticatedUserId(request);
        UserResponse response = authService.getUserById(userId);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
