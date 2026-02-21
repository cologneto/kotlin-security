package com.cologneto.copilot.securityapi.repository

import com.cologneto.copilot.securityapi.entity.Permission
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.*

@Repository
interface PermissionRepository : JpaRepository<Permission, Long> {
    fun findByName(name: String): Optional<Permission>
    fun findByNameIn(names: Collection<String>): List<Permission>
}

