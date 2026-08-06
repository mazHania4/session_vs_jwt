package com.sa.jwt.services;

import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.dtos.UserResp;
import com.sa.jwt.models.User;

public interface UserService {

    User getUserByEmail(String email) throws NotFoundException;
    UserResp getUserProfileByEmail(String email) throws NotFoundException;
    UserResp ban(String email) throws NotFoundException;
    void changePassword(String username, String currentPassword, String newPassword) throws NotFoundException;

}
