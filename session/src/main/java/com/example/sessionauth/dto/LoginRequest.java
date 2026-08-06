package com.example.sessionauth.dto;

public record LoginRequest (
    String email,
    String password
) { }
