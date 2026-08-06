package com.sa.jwt.controllers;

import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.dtos.LoginReq;
import com.sa.jwt.dtos.LoginResp;
import com.sa.jwt.services.AuthServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthServiceImpl authService;

    @PostMapping("/login")
    public LoginResp login(@RequestBody LoginReq request) throws NotFoundException {
        return authService.login(request);
    }

    /*
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring("Bearer ".length());
        authService.logout(token);
        return ResponseEntity.noContent().build();
    }
    */

}