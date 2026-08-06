package com.example.sessionauth.dto;

public record LoginRequest (
    String username,
    String password
) { }
