package com.cologneto.copilot.securityapi.controller

import com.cologneto.copilot.securityapi.dto.*
import com.cologneto.copilot.securityapi.service.AuthenticationService
import jakarta.validation.Valid
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
class AuthenticationController {

    @Autowired
    private lateinit var authenticationService: AuthenticationService

    @PostMapping("/login")
    fun login(@Valid @RequestBody request: LoginRequest): ResponseEntity<AuthResponse> {
        val response = authenticationService.login(request)
        return ResponseEntity.ok(response)
    }

    @PostMapping("/register")
    fun register(@Valid @RequestBody request: RegisterRequest): ResponseEntity<AuthResponse> {
        val response = authenticationService.register(request)
        return ResponseEntity.status(HttpStatus.CREATED).body(response)
    }

    @PostMapping("/refresh")
    fun refreshToken(): ResponseEntity<AuthResponse> {
        val username = SecurityContextHolder.getContext().authentication.name
        val response = authenticationService.refreshToken(username)
        return ResponseEntity.ok(response)
    }

    @PostMapping("/change-password")
    fun changePassword(@Valid @RequestBody request: ChangePasswordRequest): ResponseEntity<String> {
        val username = SecurityContextHolder.getContext().authentication.name
        val message = authenticationService.changePassword(username, request)
        return ResponseEntity.ok(message)
    }

    @GetMapping("/me")
    fun getCurrentUser(): ResponseEntity<Map<String, Any?>> {
        val authentication = SecurityContextHolder.getContext().authentication
        val response = mapOf(
            "username" to authentication.name,
            "authorities" to authentication.authorities.map { it.authority }
        )
        return ResponseEntity.ok(response)
    }
}

