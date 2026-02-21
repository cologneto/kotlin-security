package com.cologneto.copilot.securityapi.service

import com.cologneto.copilot.securityapi.dto.UserDto
import com.cologneto.copilot.securityapi.entity.User
import com.cologneto.copilot.securityapi.exception.ResourceNotFoundException
import com.cologneto.copilot.securityapi.repository.UserRepository
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.security.core.GrantedAuthority
import org.springframework.security.core.authority.SimpleGrantedAuthority
import org.springframework.security.core.userdetails.UserDetails
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.security.core.userdetails.UsernameNotFoundException
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
@Transactional
class UserDetailsServiceImpl : UserDetailsService {

    @Autowired
    private lateinit var userRepository: UserRepository

    override fun loadUserByUsername(username: String): UserDetails {
        val user = userRepository.findByUsername(username)
            .orElseThrow { UsernameNotFoundException("User not found with username: $username") }

        val authorities = mutableListOf<GrantedAuthority>()

        // Add roles as authorities
        user.roles.forEach { role ->
            authorities.add(SimpleGrantedAuthority(role.name))
            // Add permissions as authorities
            role.permissions.forEach { permission ->
                authorities.add(SimpleGrantedAuthority(permission.name))
            }
        }

        return org.springframework.security.core.userdetails.User(
            user.username,
            user.password,
            user.isActive,
            true,
            true,
            true,
            authorities
        )
    }
}

@Service
@Transactional
class UserService {

    @Autowired
    private lateinit var userRepository: UserRepository

    fun getUserById(id: Long): UserDto {
        val user = userRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("User not found with id: $id") }
        return toUserDto(user)
    }

    fun getUserByUsername(username: String): UserDto {
        val user = userRepository.findByUsername(username)
            .orElseThrow { ResourceNotFoundException("User not found with username: $username") }
        return toUserDto(user)
    }

    fun getAllUsers(): List<UserDto> {
        return userRepository.findAll().map { toUserDto(it) }
    }

    fun isUserActive(username: String): Boolean {
        val user = userRepository.findByUsername(username)
            .orElseThrow { ResourceNotFoundException("User not found") }
        return user.isActive
    }

    fun deactivateUser(id: Long): UserDto {
        val user = userRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("User not found with id: $id") }
        val deactivatedUser = user.copy(isActive = false)
        val savedUser = userRepository.save(deactivatedUser)
        return toUserDto(savedUser)
    }

    fun activateUser(id: Long): UserDto {
        val user = userRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("User not found with id: $id") }
        val activatedUser = user.copy(isActive = true)
        val savedUser = userRepository.save(activatedUser)
        return toUserDto(savedUser)
    }

    fun deleteUser(id: Long) {
        val user = userRepository.findById(id)
            .orElseThrow { ResourceNotFoundException("User not found with id: $id") }
        userRepository.delete(user)
    }

    private fun toUserDto(user: User): UserDto {
        return UserDto(
            id = user.id,
            username = user.username,
            email = user.email,
            isActive = user.isActive,
            roles = user.roles.map { it.name }
        )
    }
}

