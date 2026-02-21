package com.cologneto.copilot.securityapi.controller

import com.cologneto.copilot.securityapi.dto.RoleDto
import com.cologneto.copilot.securityapi.service.AuthorizationService
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/roles")
@PreAuthorize("hasRole('ADMIN')")
class RoleController {

    @Autowired
    private lateinit var authorizationService: AuthorizationService

    @PostMapping
    fun createRole(
        @RequestParam name: String,
        @RequestParam(required = false, defaultValue = "") description: String
    ): ResponseEntity<RoleDto> {
        val role = authorizationService.createRole(name, description)
        return ResponseEntity.status(HttpStatus.CREATED).body(role)
    }

    @GetMapping
    fun getAllRoles(): ResponseEntity<List<RoleDto>> {
        val roles = authorizationService.getAllRoles()
        return ResponseEntity.ok(roles)
    }

    @GetMapping("/{id}")
    fun getRoleById(@PathVariable id: Long): ResponseEntity<RoleDto> {
        val role = authorizationService.getRoleById(id)
        return ResponseEntity.ok(role)
    }

    @GetMapping("/name/{name}")
    fun getRoleByName(@PathVariable name: String): ResponseEntity<RoleDto> {
        val role = authorizationService.getRoleByName(name)
        return ResponseEntity.ok(role)
    }

    @PutMapping("/{id}")
    fun updateRole(
        @PathVariable id: Long,
        @RequestParam name: String,
        @RequestParam(required = false, defaultValue = "") description: String
    ): ResponseEntity<RoleDto> {
        val role = authorizationService.updateRole(id, name, description)
        return ResponseEntity.ok(role)
    }

    @DeleteMapping("/{id}")
    fun deleteRole(@PathVariable id: Long): ResponseEntity<String> {
        authorizationService.deleteRole(id)
        return ResponseEntity.ok("Role deleted successfully")
    }

    @PostMapping("/{roleId}/permissions/{permissionId}")
    fun assignPermissionToRole(
        @PathVariable roleId: Long,
        @PathVariable permissionId: Long
    ): ResponseEntity<RoleDto> {
        val role = authorizationService.assignPermissionToRole(roleId, permissionId)
        return ResponseEntity.ok(role)
    }

    @DeleteMapping("/{roleId}/permissions/{permissionId}")
    fun removePermissionFromRole(
        @PathVariable roleId: Long,
        @PathVariable permissionId: Long
    ): ResponseEntity<RoleDto> {
        val role = authorizationService.removePermissionFromRole(roleId, permissionId)
        return ResponseEntity.ok(role)
    }
}

