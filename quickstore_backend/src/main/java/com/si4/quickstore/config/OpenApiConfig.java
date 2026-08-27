package com.si4.quickstore.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI quickStoreOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("QuickStore API")
                        .description("API REST do e-commerce QuickStore construída com Spring Boot 3 e MVC.")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Equipe QuickStore")
                                .email("contato@quickstore.com"))
                        .license(new License().name("Apache 2.0")));
    }
}
