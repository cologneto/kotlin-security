package com.cologneto.copilot.securityapi.dto

import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

data class LoginRequest(
    @NotBlank(message = "Username is required")
    val username: String = "",

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    val password: String = ""
)

data class RegisterRequest(
    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 50, message = "Username must be between 3 and 50 characters")
    val username: String = "",

    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    val email: String = "",

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    val password: String = "",

    @NotBlank(message = "Confirm password is required")
    val confirmPassword: String = ""
)

data class AuthResponse(
    val token: String,
    val type: String = "Bearer",
    val username: String,
    val email: String,
    val roles: List<String>
)

data class RefreshTokenRequest(
    @NotBlank(message = "Refresh token is required")
    val refreshToken: String = ""
)

data class ChangePasswordRequest(
    @NotBlank(message = "Current password is required")
    val currentPassword: String = "",

    @NotBlank(message = "New password is required")
    @Size(min = 6, message = "New password must be at least 6 characters")
    val newPassword: String = "",

    @NotBlank(message = "Confirm password is required")
    val confirmPassword: String = ""
)

