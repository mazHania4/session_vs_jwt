package com.example.sessionauth;

import com.example.sessionauth.config.EnvConfig;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class SessionAuthApplication {

    public static void main(String[] args) {
        new EnvConfig();
        SpringApplication.run(SessionAuthApplication.class, args);
    }
}
