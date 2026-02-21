package com.cologneto.copilot.securityapi.controller

import com.cologneto.copilot.securityapi.dto.PermissionDto
import com.cologneto.copilot.securityapi.service.AuthorizationService
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/permissions")
@PreAuthorize("hasRole('ADMIN')")
class PermissionController {

    @Autowired
    private lateinit var authorizationService: AuthorizationService

    @PostMapping
    fun createPermission(
        @RequestParam name: String,
        @RequestParam(required = false, defaultValue = "") description: String
    ): ResponseEntity<PermissionDto> {
        val permission = authorizationService.createPermission(name, description)
        return ResponseEntity.status(HttpStatus.CREATED).body(permission)
    }

    @GetMapping
    fun getAllPermissions(): ResponseEntity<List<PermissionDto>> {
        val permissions = authorizationService.getAllPermissions()
        return ResponseEntity.ok(permissions)
    }

    @GetMapping("/{id}")
    fun getPermissionById(@PathVariable id: Long): ResponseEntity<PermissionDto> {
        val permission = authorizationService.getPermissionById(id)
        return ResponseEntity.ok(permission)
    }

    @DeleteMapping("/{id}")
    fun deletePermission(@PathVariable id: Long): ResponseEntity<String> {
        authorizationService.deletePermission(id)
        return ResponseEntity.ok("Permission deleted successfully")
    }
}

