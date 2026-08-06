package com.sa.jwt.controllers;

import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.dtos.BanUserReq;
import com.sa.jwt.dtos.UserResp;
import com.sa.jwt.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;

    @PostMapping("/ban")
    @PreAuthorize("hasRole('ADMIN')")
    public UserResp ban(@RequestBody BanUserReq request) throws NotFoundException {
        return userService.ban(request.email());
    }

}