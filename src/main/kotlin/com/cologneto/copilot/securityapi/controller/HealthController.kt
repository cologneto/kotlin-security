package com.cologneto.copilot.securityapi.controller

import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api")
class HealthController {

    @GetMapping("/health")
    fun health(): ResponseEntity<Map<String, String>> {
        return ResponseEntity.ok(mapOf("status" to "UP", "message" to "Security API is running"))
    }

    @GetMapping("/version")
    fun version(): ResponseEntity<Map<String, String>> {
        return ResponseEntity.ok(mapOf(
            "version" to "1.0.0",
            "name" to "Security Authentication & Authorization API"
        ))
    }
}

