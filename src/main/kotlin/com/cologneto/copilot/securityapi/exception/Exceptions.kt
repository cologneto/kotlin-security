package com.cologneto.copilot.securityapi.exception

class ResourceNotFoundException(message: String) : RuntimeException(message)

class UnauthorizedException(message: String) : RuntimeException(message)

class ValidationException(message: String) : RuntimeException(message)

class DuplicateResourceException(message: String) : RuntimeException(message)

class PasswordMismatchException(message: String) : RuntimeException(message)

