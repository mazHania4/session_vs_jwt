package com.sa.jwt.repository;

import com.sa.jwt.models.User;
import com.sa.jwt.models.enums.UserRole;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class InMemoryUserRepository implements UserRepository{

    private final Map<String, User> database = new ConcurrentHashMap<>();

    public InMemoryUserRepository(PasswordEncoder passwordEncoder){
        this.database.put("user1@mail.com", new User(1, "user1@mail.com", passwordEncoder.encode("password123"), UserRole.USER, false));
        this.database.put("user2@mail.com", new User(2, "user2@mail.com", passwordEncoder.encode("password123"), UserRole.USER, false));
        this.database.put("admin@mail.com", new User(3, "admin1@mail.com", passwordEncoder.encode("password123"), UserRole.ADMIN, false));
    }

    @Override
    public Optional<User> findUserByEmail(String email) {
        return Optional.ofNullable(database.get(email));
    }

    @Override
    public List<User> findAll() {
        return database.values().stream().toList();
    }
}
