package com.sa.jwt.dtos;

public record LoginReq(
    String email,
    String password
) { }
