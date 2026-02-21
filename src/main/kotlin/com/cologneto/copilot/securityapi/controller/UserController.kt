package com.cologneto.copilot.securityapi.controller

import com.cologneto.copilot.securityapi.dto.RoleDto
import com.cologneto.copilot.securityapi.dto.UserDto
import com.cologneto.copilot.securityapi.service.AuthorizationService
import com.cologneto.copilot.securityapi.service.UserService
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/users")
class UserController {

    @Autowired
    private lateinit var userService: UserService

    @Autowired
    private lateinit var authorizationService: AuthorizationService

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    fun getUserById(@PathVariable id: Long): ResponseEntity<UserDto> {
        val user = userService.getUserById(id)
        return ResponseEntity.ok(user)
    }

    @GetMapping("/username/{username}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    fun getUserByUsername(@PathVariable username: String): ResponseEntity<UserDto> {
        val user = userService.getUserByUsername(username)
        return ResponseEntity.ok(user)
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    fun getAllUsers(): ResponseEntity<List<UserDto>> {
        val users = userService.getAllUsers()
        return ResponseEntity.ok(users)
    }

    @PutMapping("/{userId}/roles/{roleId}")
    @PreAuthorize("hasRole('ADMIN')")
    fun assignRoleToUser(
        @PathVariable userId: Long,
        @PathVariable roleId: Long
    ): ResponseEntity<UserDto> {
        val user = authorizationService.assignRoleToUser(userId, roleId)
        return ResponseEntity.ok(user)
    }

    @DeleteMapping("/{userId}/roles/{roleId}")
    @PreAuthorize("hasRole('ADMIN')")
    fun removeRoleFromUser(
        @PathVariable userId: Long,
        @PathVariable roleId: Long
    ): ResponseEntity<UserDto> {
        val user = authorizationService.removeRoleFromUser(userId, roleId)
        return ResponseEntity.ok(user)
    }

    @GetMapping("/{userId}/roles")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    fun getUserRoles(@PathVariable userId: Long): ResponseEntity<List<RoleDto>> {
        val roles = authorizationService.getUserRoles(userId)
        return ResponseEntity.ok(roles)
    }

    @GetMapping("/{userId}/permissions/{permissionName}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    fun hasPermission(
        @PathVariable userId: Long,
        @PathVariable permissionName: String
    ): ResponseEntity<Map<String, Boolean>> {
        val hasPermission = authorizationService.hasPermission(userId, permissionName)
        return ResponseEntity.ok(mapOf("hasPermission" to hasPermission))
    }

    @PutMapping("/{id}/deactivate")
    @PreAuthorize("hasRole('ADMIN')")
    fun deactivateUser(@PathVariable id: Long): ResponseEntity<UserDto> {
        val user = userService.deactivateUser(id)
        return ResponseEntity.ok(user)
    }

    @PutMapping("/{id}/activate")
    @PreAuthorize("hasRole('ADMIN')")
    fun activateUser(@PathVariable id: Long): ResponseEntity<UserDto> {
        val user = userService.activateUser(id)
        return ResponseEntity.ok(user)
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    fun deleteUser(@PathVariable id: Long): ResponseEntity<String> {
        userService.deleteUser(id)
        return ResponseEntity.ok("User deleted successfully")
    }
}

