package com.sa.jwt;

import com.sa.jwt.config.EnvConfig;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class JwtAuthApplication {

    public static void main(String[] args) {
        new EnvConfig();
        SpringApplication.run(JwtAuthApplication.class, args);
    }

}
