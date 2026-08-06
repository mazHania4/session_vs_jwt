package com.sa.jwt.dtos;

import com.sa.jwt.models.enums.UserRole;

public record UserResp (
    Integer id,
    String email,
    UserRole role,
    Boolean isBanned
) { }
