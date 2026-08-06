package com.sa.jwt.repository;

import com.sa.jwt.models.User;

import java.util.List;
import java.util.Optional;

public interface UserRepository {

    Optional<User> findUserByEmail(String email);
    List<User> findAll();
}
