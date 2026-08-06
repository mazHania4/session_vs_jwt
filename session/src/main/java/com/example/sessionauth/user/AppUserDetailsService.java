package com.example.sessionauth.user;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

/**
 * Stands in for a real user table. Only ever consulted at login time by
 * AuthenticationManager / DaoAuthenticationProvider — once authenticated,
 * subsequent requests are recognized via the session, not by looking this
 * up again.
 */
@Service
public class AppUserDetailsService implements UserDetailsService {

    private final Map<String, UserDetails> users;

    public AppUserDetailsService(PasswordEncoder passwordEncoder) {
        this.users = Map.of(
                "alice", User.builder()
                        .username("alice")
                        .password(passwordEncoder.encode("password123"))
                        .roles("USER")
                        .build(),
                "admin", User.builder()
                        .username("admin")
                        .password(passwordEncoder.encode("adminpass"))
                        .roles("ADMIN")
                        .build()
        );
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        UserDetails user = users.get(username);
        if (user == null) {
            throw new UsernameNotFoundException("User not found: " + username);
        }
        return user;
    }
}
