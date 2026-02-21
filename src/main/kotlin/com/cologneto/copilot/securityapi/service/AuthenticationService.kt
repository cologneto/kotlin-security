package com.cologneto.copilot.securityapi.service

import com.cologneto.copilot.securityapi.dto.*
import com.cologneto.copilot.securityapi.entity.User
import com.cologneto.copilot.securityapi.exception.DuplicateResourceException
import com.cologneto.copilot.securityapi.exception.PasswordMismatchException
import com.cologneto.copilot.securityapi.exception.ResourceNotFoundException
import com.cologneto.copilot.securityapi.exception.ValidationException
import com.cologneto.copilot.securityapi.repository.RoleRepository
import com.cologneto.copilot.securityapi.repository.UserRepository
import com.cologneto.copilot.securityapi.security.jwt.JwtTokenProvider
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime

@Service
@Transactional
class AuthenticationService {

    @Autowired
    private lateinit var userRepository: UserRepository

    @Autowired
    private lateinit var roleRepository: RoleRepository

    @Autowired
    private lateinit var jwtTokenProvider: JwtTokenProvider

    @Autowired
    private lateinit var passwordEncoder: PasswordEncoder

    @Autowired
    private lateinit var authenticationManager: AuthenticationManager

    fun login(request: LoginRequest): AuthResponse {
        val user = userRepository.findByUsername(request.username)
            .orElseThrow { ResourceNotFoundException("User not found with username: ${request.username}") }

        if (!user.isActive) {
            throw ValidationException("User account is disabled")
        }

        if (!passwordEncoder.matches(request.password, user.password)) {
            throw ValidationException("Invalid password")
        }

        // Authenticate
        val authentication = authenticationManager.authenticate(
            UsernamePasswordAuthenticationToken(request.username, request.password)
        )

        // Update last login
        val updatedUser = user.copy(lastLoginAt = LocalDateTime.now())
        userRepository.save(updatedUser)

        val token = jwtTokenProvider.generateToken(authentication)
        val roles = user.roles.map { it.name }

        return AuthResponse(
            token = token,
            username = user.username,
            email = user.email,
            roles = roles
        )
    }

    fun register(request: RegisterRequest): AuthResponse {
        // Validation
        if (request.password != request.confirmPassword) {
            throw PasswordMismatchException("Passwords do not match")
        }

        if (userRepository.existsByUsername(request.username)) {
            throw DuplicateResourceException("Username already exists: ${request.username}")
        }

        if (userRepository.existsByEmail(request.email)) {
            throw DuplicateResourceException("Email already exists: ${request.email}")
        }

        // Get default user role
        val userRole = roleRepository.findByName("ROLE_USER")
            .orElseThrow { ResourceNotFoundException("Default role not found") }

        // Create new user
        val newUser = User(
            username = request.username,
            email = request.email,
            password = passwordEncoder.encode(request.password),
            isActive = true,
            roles = mutableSetOf(userRole)
        )

        val savedUser = userRepository.save(newUser)

        // Generate token
        val token = jwtTokenProvider.generateTokenFromUsername(
            savedUser.username,
            userRole.permissions.map { org.springframework.security.core.authority.SimpleGrantedAuthority(it.name) }
        )

        return AuthResponse(
            token = token,
            username = savedUser.username,
            email = savedUser.email,
            roles = listOf(userRole.name)
        )
    }

    fun changePassword(username: String, request: ChangePasswordRequest): String {
        val user = userRepository.findByUsername(username)
            .orElseThrow { ResourceNotFoundException("User not found") }

        if (request.newPassword != request.confirmPassword) {
            throw PasswordMismatchException("New passwords do not match")
        }

        if (!passwordEncoder.matches(request.currentPassword, user.password)) {
            throw ValidationException("Current password is incorrect")
        }

        val updatedUser = user.copy(password = passwordEncoder.encode(request.newPassword))
        userRepository.save(updatedUser)

        return "Password changed successfully"
    }

    fun refreshToken(username: String): AuthResponse {
        val user = userRepository.findByUsername(username)
            .orElseThrow { ResourceNotFoundException("User not found") }

        if (!user.isActive) {
            throw ValidationException("User account is disabled")
        }

        val authorities = user.roles.flatMap { it.permissions }
            .map { org.springframework.security.core.authority.SimpleGrantedAuthority(it.name) }

        val token = jwtTokenProvider.generateTokenFromUsername(user.username, authorities)
        val roles = user.roles.map { it.name }

        return AuthResponse(
            token = token,
            username = user.username,
            email = user.email,
            roles = roles
        )
    }
}

