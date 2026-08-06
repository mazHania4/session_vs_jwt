package com.sa.jwt.services;

import com.sa.jwt.config.auth.JwtService;
//import com.sa.jwt.config.auth.TokenBlacklistService;
import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.dtos.LoginReq;
import com.sa.jwt.dtos.LoginResp;
import com.sa.jwt.mappers.UserMapper;
import com.sa.jwt.models.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService{

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserMapper userMapper;
    private final UserService userService;
    //private final TokenBlacklistService tokenBlacklistService;

    public LoginResp login(LoginReq request) throws NotFoundException {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );
        var principal = (org.springframework.security.core.userdetails.User) authentication.getPrincipal();
        User user = userService.getUserByEmail(principal.getUsername());
        String token = jwtService.generateToken(request.email(), user.getRole().name());
        return userMapper.userToLoginResponse(user, token, "Bearer");
    }

    /*
    public void logout(String token) {
        long expiryMs = jwtService.extractExpiration(token).getTime();
        tokenBlacklistService.blacklist(token, expiryMs);
    }
     */
}
