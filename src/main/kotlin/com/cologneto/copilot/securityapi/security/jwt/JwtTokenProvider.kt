package com.cologneto.copilot.securityapi.security.jwt

import io.jsonwebtoken.Jwts
import io.jsonwebtoken.security.Keys
import org.springframework.beans.factory.annotation.Value
import org.springframework.security.core.Authentication
import org.springframework.security.core.GrantedAuthority
import org.springframework.stereotype.Component
import javax.crypto.SecretKey
import java.util.*

@Component
class JwtTokenProvider {

    @Value("\${app.jwt.secret:mySecureSecretKeyForJWTTokenGenerationAndValidation}")
    private lateinit var jwtSecret: String

    @Value("\${app.jwt.expiration:86400000}")
    private var jwtExpirationMs: Int = 86400000 // Default: 24 hours

    @Value("\${app.jwt.refresh-expiration:604800000}")
    private var refreshTokenExpirationMs: Int = 604800000 // Default: 7 days

    private fun getSigningKey(): SecretKey {
        return Keys.hmacShaKeyFor(jwtSecret.toByteArray())
    }

    fun generateToken(authentication: Authentication): String {
        val authorities = authentication.authorities.map { it.authority }

        return Jwts.builder()
            .subject(authentication.name)
            .claim("authorities", authorities)
            .issuedAt(Date())
            .expiration(Date(System.currentTimeMillis() + jwtExpirationMs))
            .signWith(getSigningKey())
            .compact()
    }

    fun generateTokenFromUsername(username: String, authorities: Collection<GrantedAuthority> = emptyList()): String {
        val authoritiesList = authorities.map { it.authority }

        return Jwts.builder()
            .subject(username)
            .claim("authorities", authoritiesList)
            .issuedAt(Date())
            .expiration(Date(System.currentTimeMillis() + jwtExpirationMs))
            .signWith(getSigningKey())
            .compact()
    }

    fun generateRefreshToken(username: String): String {
        return Jwts.builder()
            .subject(username)
            .claim("type", "refresh")
            .issuedAt(Date())
            .expiration(Date(System.currentTimeMillis() + refreshTokenExpirationMs))
            .signWith(getSigningKey())
            .compact()
    }

    fun getUsernameFromToken(token: String): String {
        return Jwts.parser()
            .verifyWith(Keys.hmacShaKeyFor(jwtSecret.toByteArray()))
            .build()
            .parseSignedClaims(token)
            .payload
            .subject
    }

    @Suppress("UNCHECKED_CAST")
    fun getAuthoritiesFromToken(token: String): List<String> {
        val claims = Jwts.parser()
            .verifyWith(Keys.hmacShaKeyFor(jwtSecret.toByteArray()))
            .build()
            .parseSignedClaims(token)
            .payload

        return (claims["authorities"] as? List<String>) ?: emptyList()
    }

    fun validateToken(token: String): Boolean {
        return try {
            Jwts.parser()
                .verifyWith(Keys.hmacShaKeyFor(jwtSecret.toByteArray()))
                .build()
                .parseSignedClaims(token)
            true
        } catch (e: Exception) {
            false
        }
    }

    fun isTokenExpired(token: String): Boolean {
        return try {
            val claims = Jwts.parser()
                .verifyWith(Keys.hmacShaKeyFor(jwtSecret.toByteArray()))
                .build()
                .parseSignedClaims(token)
                .payload
            claims.expiration.before(Date())
        } catch (e: Exception) {
            true
        }
    }
}

