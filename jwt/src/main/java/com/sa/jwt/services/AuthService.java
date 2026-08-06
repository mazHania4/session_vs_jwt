package com.sa.jwt.services;

import com.sa.jwt.dtos.LoginReq;
import com.sa.jwt.dtos.LoginResp;

public interface AuthService {

    LoginResp login(LoginReq request);

    //void logout(String token);

}
