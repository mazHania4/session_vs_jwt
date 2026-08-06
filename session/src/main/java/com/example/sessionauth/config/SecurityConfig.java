package com.example.sessionauth.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityContextRepository securityContextRepository() {
        return new HttpSessionSecurityContextRepository();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http,
                                                     SecurityContextRepository securityContextRepository) throws Exception {
        http
                // Session-based auth relies on an ambient cookie
                // CookieCsrfTokenRepository is the standard pattern for an API
                // consumed by a separate frontend rather than server-rendered
                // forms: the token is exposed via a JS-readable cookie (XSRF-TOKEN),
                // and the client is expected to read it and echo
                // it back in a request header on state-changing requests.
                //
                // CsrfTokenRequestAttributeHandler  is used here because that
                // default XORs/unmasks the token for server-rendered forms; with
                // a cookie-based double-submit pattern, the client needs to send
                // back exactly the raw value it read from the cookie.
                .csrf(csrf -> csrf
                        .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
                        .csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler())
                )

                .securityContext(context -> context.securityContextRepository(securityContextRepository))

                // IF_REQUIRED (the default) is spelled out here for clarity: a
                // session is created only once something actually needs one,
                // i.e. on successful login. Session fixation protection
                // (changeSessionId) is also on by default and isn't disabled
                // anywhere below.
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED))

                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/auth/login", "/auth/csrf").permitAll()
                        .requestMatchers("/swagger-ui/**").permitAll()
                        .requestMatchers("/v3/api-docs/**").permitAll()
                        .anyRequest().authenticated()
                )

                // Without formLogin() configured, an unauthenticated request would
                // otherwise fall through to Spring Security's default handling.
                // For an API we want a plain 401, not a redirect to a login page.
                .exceptionHandling(ex -> ex.authenticationEntryPoint(
                        (request, response, authException) ->
                                response.sendError(HttpStatus.UNAUTHORIZED.value(), "Unauthorized")
                ));

        return http.build();
    }
}
