package com.sa.jwt.dtos;

public record LoginResp(
    UserResp user,
    String token,
    String tokenType
){ }
