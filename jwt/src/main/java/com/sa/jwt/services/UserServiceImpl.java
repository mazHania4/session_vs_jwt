package com.sa.jwt.services;

import com.sa.jwt.config.exceptions.InvalidCredentials;
import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.dtos.UserResp;
import com.sa.jwt.mappers.UserMapper;
import com.sa.jwt.models.User;
import com.sa.jwt.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService{

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    @Override
    public User getUserByEmail(String email) throws NotFoundException {
        return this.userRepository.findUserByEmail(email)
                .orElseThrow(() -> new NotFoundException("No se encontró el usuario con el correo: " + email));
    }

    @Override
    public UserResp getUserProfileByEmail(String email) throws NotFoundException {
        return userMapper.userToUserRespDTO(getUserByEmail(email));
    }

    @Override
    public UserResp ban(String email) throws NotFoundException {
        User user = getUserByEmail(email);
        user.setBanned(true);
        return userMapper.userToUserRespDTO(user);
    }

    @Override
    public void changePassword(String username, String currentPassword, String newPassword) throws NotFoundException {
        User user = getUserByEmail(username);
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new InvalidCredentials("Incorrect password");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
    }

}
