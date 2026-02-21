package com.cologneto.copilot.securityapi.entity

import jakarta.persistence.*

@Entity
@Table(name = "permissions")
data class Permission(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    @Column(nullable = false, unique = true)
    val name: String = "",

    @Column
    val description: String = ""
) {
    override fun toString(): String = "Permission(id=$id, name='$name')"
}

