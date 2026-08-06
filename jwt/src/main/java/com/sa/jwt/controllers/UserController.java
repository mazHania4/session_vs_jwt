package com.sa.jwt.controllers;

import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.dtos.ChangePasswordReq;
import com.sa.jwt.dtos.UserResp;
import com.sa.jwt.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/me")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;


    @GetMapping
    public UserResp me(Authentication authentication) throws NotFoundException {
        return userService.getUserProfileByEmail(authentication.getName());
    }

    @PostMapping("/password")
    public ResponseEntity<Void> changePassword(Authentication authentication, @RequestBody ChangePasswordReq request) throws NotFoundException {
        userService.changePassword(authentication.getName(), request.currentPassword(), request.newPassword());
        return ResponseEntity.noContent().build();
    }
}