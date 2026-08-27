package com.si4.quickstore.dto.response;

public record AuthResponse(
    String token,
    UserResponse user
) {}
