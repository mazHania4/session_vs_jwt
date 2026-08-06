package com.sa.jwt.dtos;

public record ChangePasswordReq(
    String currentPassword,
    String newPassword
) { }
