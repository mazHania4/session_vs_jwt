package com.sa.jwt.config.auth;

import com.sa.jwt.config.exceptions.NotFoundException;
import com.sa.jwt.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

/**
 * Stands in for a real user table. This is the same UserDetailsService
 * contract used by session-based auth — swapping this class for a
 * JPA-backed one later is a drop-in change; nothing else in the security
 * setup needs to know the difference.
 */
@Service
@RequiredArgsConstructor
public class AppUserDetailsService implements UserDetailsService {

    private final UserService userService;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        com.sa.jwt.models.User user;
        try {
            user = userService.getUserByEmail(username);
        } catch (NotFoundException e) {
            throw new UsernameNotFoundException("User not found: " + username);
        }

        return User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .roles(user.getRole().name())
                .disabled(user.isBanned())
                .build();
    }
}
