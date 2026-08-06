package com.sa.jwt.config.auth;

import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class TokenBlacklistService {

    // token -> expiry epoch millis, so we know when it's safe to forget it
    private final Map<String, Long> blacklist = new ConcurrentHashMap<>();

    public void blacklist(String token, long expiryEpochMs) {
        blacklist.put(token, expiryEpochMs);
    }

    public boolean isBlacklisted(String token) {
        Long expiry = blacklist.get(token);
        if (expiry == null) {
            return false;
        }
        if (expiry < System.currentTimeMillis()) {
            // The token would be rejected as expired anyway; no need to keep it.
            blacklist.remove(token);
            return false;
        }
        return true;
    }
}
