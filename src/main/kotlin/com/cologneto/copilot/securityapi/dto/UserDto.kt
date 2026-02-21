package com.cologneto.copilot.securityapi.dto

data class UserDto(
    val id: Long,
    val username: String,
    val email: String,
    val isActive: Boolean,
    val roles: List<String>
)

data class RoleDto(
    val id: Long,
    val name: String,
    val description: String,
    val permissions: List<String>
)

data class PermissionDto(
    val id: Long,
    val name: String,
    val description: String
)

