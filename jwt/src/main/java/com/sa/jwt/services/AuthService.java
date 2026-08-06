package com.sa.jwt.services;

import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.dtos.LoginReq;
import com.sa.jwt.dtos.LoginResp;

public interface AuthService {

    LoginResp login(LoginReq request) throws NotFoundException;

    //void logout(String token);

}
