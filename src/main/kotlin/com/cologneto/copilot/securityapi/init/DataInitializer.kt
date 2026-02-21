package com.cologneto.copilot.securityapi.init

import com.cologneto.copilot.securityapi.entity.Permission
import com.cologneto.copilot.securityapi.entity.Role
import com.cologneto.copilot.securityapi.entity.User
import com.cologneto.copilot.securityapi.repository.PermissionRepository
import com.cologneto.copilot.securityapi.repository.RoleRepository
import com.cologneto.copilot.securityapi.repository.UserRepository
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.CommandLineRunner
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Component

@Component
class DataInitializer : CommandLineRunner {

    @Autowired
    private lateinit var permissionRepository: PermissionRepository

    @Autowired
    private lateinit var roleRepository: RoleRepository

    @Autowired
    private lateinit var userRepository: UserRepository

    @Autowired
    private lateinit var passwordEncoder: PasswordEncoder

    override fun run(vararg args: String?) {
        // Initialize permissions
        val permissions = listOf(
            Permission(name = "READ_USERS", description = "Read user information"),
            Permission(name = "CREATE_USERS", description = "Create new users"),
            Permission(name = "UPDATE_USERS", description = "Update user information"),
            Permission(name = "DELETE_USERS", description = "Delete users"),
            Permission(name = "MANAGE_ROLES", description = "Manage roles"),
            Permission(name = "MANAGE_PERMISSIONS", description = "Manage permissions"),
            Permission(name = "VIEW_REPORTS", description = "View reports"),
            Permission(name = "EXPORT_DATA", description = "Export data")
        )

        permissions.forEach { permission ->
            if (permissionRepository.findByName(permission.name).isEmpty) {
                permissionRepository.save(permission)
            }
        }

        // Initialize roles
        val userRole = roleRepository.findByName("ROLE_USER").orElseGet {
            val role = Role(
                name = "ROLE_USER",
                description = "Standard user role",
                permissions = mutableSetOf(
                    permissionRepository.findByName("READ_USERS").get(),
                    permissionRepository.findByName("VIEW_REPORTS").get()
                )
            )
            roleRepository.save(role)
        }

        val adminRole = roleRepository.findByName("ROLE_ADMIN").orElseGet {
            val allPermissions = permissionRepository.findAll().toMutableSet()
            val role = Role(
                name = "ROLE_ADMIN",
                description = "Administrator role with all permissions",
                permissions = allPermissions
            )
            roleRepository.save(role)
        }

        // Initialize default users
        if (userRepository.findByUsername("admin").isEmpty) {
            val adminUser = User(
                username = "admin",
                email = "admin@securityapi.com",
                password = passwordEncoder.encode("admin123"),
                isActive = true,
                roles = mutableSetOf(adminRole)
            )
            userRepository.save(adminUser)
        }

        if (userRepository.findByUsername("user").isEmpty) {
            val standardUser = User(
                username = "user",
                email = "user@securityapi.com",
                password = passwordEncoder.encode("user123"),
                isActive = true,
                roles = mutableSetOf(userRole)
            )
            userRepository.save(standardUser)
        }
    }
}

