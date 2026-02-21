package com.cologneto.copilot.securityapi.repository

import com.cologneto.copilot.securityapi.entity.Role
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.*

@Repository
interface RoleRepository : JpaRepository<Role, Long> {
    fun findByName(name: String): Optional<Role>
    fun findByNameIn(names: Collection<String>): List<Role>
}

