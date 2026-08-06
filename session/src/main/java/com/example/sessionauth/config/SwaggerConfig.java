package com.example.sessionauth.config;

import io.swagger.v3.oas.models.OpenAPI;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuración de Swagger/OpenAPI para la documentación automática de la API
 * REST.
 * Esta clase define la configuración necesaria para exponer la documentación de
 * la API utilizando Swagger UI a través de la especificación OpenAPI 3.
 */
@Configuration
public class SwaggerConfig {
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new io.swagger.v3.oas.models.info.Info().title("SESSION AUTH API")
                        .version("1.0")
                        .description("""
    Documentación de la API para autenticación session-based"""
                        ));
    }

    @Bean
    public GroupedOpenApi publicApi() {
        return GroupedOpenApi.builder()
                .group("public") // grupo de endpoints públicos
                .pathsToMatch("/session/api/**","/**") // se define el patrón de las rutas a documentar
                //.pathsToExclude("/api/hh/swagger*/**", "/api/hh/v3/api-docs*/**")
                .build();
    }
}
