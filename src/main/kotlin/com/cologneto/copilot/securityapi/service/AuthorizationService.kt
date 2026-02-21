package com.cologneto.copilot.securityapi.service

import com.cologneto.copilot.securityapi.dto.PermissionDto
import com.cologneto.copilot.securityapi.dto.RoleDto
import com.cologneto.copilot.securityapi.dto.UserDto
import com.cologneto.copilot.securityapi.entity.Permission
import com.cologneto.copilot.securityapi.entity.Role
import com.cologneto.copilot.securityapi.entity.User
import com.cologneto.copilot.securityapi.exception.DuplicateResourceException
import com.cologneto.copilot.securityapi.exception.ResourceNotFoundException
import com.cologneto.copilot.securityapi.repository.PermissionRepository
import com.cologneto.copilot.securityapi.repository.RoleRepository
import com.cologneto.copilot.securityapi.repository.UserRepository
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
@Transactional
class AuthorizationService {

    @Autowired
    private lateinit var userRepository: UserRepository

    @Autowired
    private lateinit var roleRepository: RoleRepository

    @Autowired
    private lateinit var permissionRepository: PermissionRepository

    // Role Management
    fun createRole(name: String, description: String): RoleDto {
        if (roleRepository.findByName(name).isPresent) {
            throw DuplicateResourceException("Role already exists: $name")
        }

        val role = Role(name = name, description = description)
        val savedRole = roleRepository.save(role)
        return toRoleDto(savedRole)
    }

    fun getAllRoles(): List<RoleDto> {
        return roleRepository.findAll().map { toRoleDto(it) }
    }

    fun getRoleById(id: Long): RoleDto {
        val role = roleRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Role not found with id: $id") }
        return toRoleDto(role)
    }

    fun getRoleByName(name: String): RoleDto {
        val role = roleRepository.findByName(name)
            .orElseThrow { ResourceNotFoundException("Role not found with name: $name") }
        return toRoleDto(role)
    }

    fun updateRole(id: Long, name: String, description: String): RoleDto {
        val role = roleRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Role not found with id: $id") }

        val updatedRole = role.copy(name = name, description = description)
        val savedRole = roleRepository.save(updatedRole)
        return toRoleDto(savedRole)
    }

    fun deleteRole(id: Long) {
        val role = roleRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Role not found with id: $id") }
        roleRepository.delete(role)
    }

    // Permission Management
    fun createPermission(name: String, description: String): PermissionDto {
        if (permissionRepository.findByName(name).isPresent) {
            throw DuplicateResourceException("Permission already exists: $name")
        }

        val permission = Permission(name = name, description = description)
        val savedPermission = permissionRepository.save(permission)
        return toPermissionDto(savedPermission)
    }

    fun getAllPermissions(): List<PermissionDto> {
        return permissionRepository.findAll().map { toPermissionDto(it) }
    }

    fun getPermissionById(id: Long): PermissionDto {
        val permission = permissionRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Permission not found with id: $id") }
        return toPermissionDto(permission)
    }

    fun deletePermission(id: Long) {
        val permission = permissionRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("Permission not found with id: $id") }
        permissionRepository.delete(permission)
    }

    // Role-Permission Assignment
    fun assignPermissionToRole(roleId: Long, permissionId: Long): RoleDto {
        val role = roleRepository.findById(roleId)
            .orElseThrow { ResourceNotFoundException("Role not found with id: $roleId") }
        val permission = permissionRepository.findById(permissionId)
            .orElseThrow { ResourceNotFoundException("Permission not found with id: $permissionId") }

        role.permissions.add(permission)
        val savedRole = roleRepository.save(role)
        return toRoleDto(savedRole)
    }

    fun removePermissionFromRole(roleId: Long, permissionId: Long): RoleDto {
        val role = roleRepository.findById(roleId)
            .orElseThrow { ResourceNotFoundException("Role not found with id: $roleId") }
        val permission = permissionRepository.findById(permissionId)
            .orElseThrow { ResourceNotFoundException("Permission not found with id: $permissionId") }

        role.permissions.remove(permission)
        val savedRole = roleRepository.save(role)
        return toRoleDto(savedRole)
    }

    // User Role Assignment
    fun assignRoleToUser(userId: Long, roleId: Long): UserDto {
        val user = userRepository.findById(userId)
            .orElseThrow { ResourceNotFoundException("User not found with id: $userId") }
        val role = roleRepository.findById(roleId)
            .orElseThrow { ResourceNotFoundException("Role not found with id: $roleId") }

        user.roles.add(role)
        val savedUser = userRepository.save(user)
        return toUserDto(savedUser)
    }

    fun removeRoleFromUser(userId: Long, roleId: Long): UserDto {
        val user = userRepository.findById(userId)
            .orElseThrow { ResourceNotFoundException("User not found with id: $userId") }
        val role = roleRepository.findById(roleId)
            .orElseThrow { ResourceNotFoundException("Role not found with id: $roleId") }

        user.roles.remove(role)
        val savedUser = userRepository.save(user)
        return toUserDto(savedUser)
    }

    fun getUserRoles(userId: Long): List<RoleDto> {
        val user = userRepository.findById(userId)
            .orElseThrow { ResourceNotFoundException("User not found with id: $userId") }
        return user.roles.map { toRoleDto(it) }
    }

    // User Permission Check
    fun hasPermission(userId: Long, permissionName: String): Boolean {
        val user = userRepository.findById(userId)
            .orElseThrow { ResourceNotFoundException("User not found with id: $userId") }

        return user.roles.any { role ->
            role.permissions.any { it.name == permissionName }
        }
    }

    fun hasAnyPermission(userId: Long, permissionNames: List<String>): Boolean {
        val user = userRepository.findById(userId)
            .orElseThrow { ResourceNotFoundException("User not found with id: $userId") }

        return user.roles.any { role ->
            role.permissions.any { it.name in permissionNames }
        }
    }

    // DTO Conversion
    private fun toUserDto(user: User): UserDto {
        return UserDto(
            id = user.id,
            username = user.username,
            email = user.email,
            isActive = user.isActive,
            roles = user.roles.map { it.name }
        )
    }

    private fun toRoleDto(role: Role): RoleDto {
        return RoleDto(
            id = role.id,
            name = role.name,
            description = role.description,
            permissions = role.permissions.map { it.name }
        )
    }

    private fun toPermissionDto(permission: Permission): PermissionDto {
        return PermissionDto(
            id = permission.id,
            name = permission.name,
            description = permission.description
        )
    }
}

