package com.example.quickstore.infraestructure.openapi;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

        public static final String SECURITY_SCHEME_KEY = "bearerAuth";

        @Bean
        public OpenAPI customOpenAPI() {
                return new OpenAPI()
                                .info(new Info()
                                                .title("QuickStore API — Documentação Swagger")
                                                .version("1.0.0")
                                                .description("Documentação interativa dos endpoints da API REST do QuickStore E-Commerce. "
                                                                +
                                                                "Permite explorar e testar rotas de autenticação, catálogo de produtos e perfil de usuário.")
                                                .contact(new Contact()
                                                                .name("Equipe QuickStore — SI 4°P")
                                                                .url("https://github.com/GabrielCaricchio/QuickStore_4P_Bacharelado"))
                                                .license(new License()
                                                                .name("Apache 2.0")
                                                                .url("https://www.apache.org/licenses/LICENSE-2.0")))
                                .servers(List.of(
                                                new Server().url("http://localhost:8080")
                                                                .description("Servidor Local / Docker Backend")))
                                .addSecurityItem(new SecurityRequirement().addList(SECURITY_SCHEME_KEY))
                                .components(new Components()
                                                .addSecuritySchemes(SECURITY_SCHEME_KEY,
                                                                new SecurityScheme()
                                                                                .name(SECURITY_SCHEME_KEY)
                                                                                .type(SecurityScheme.Type.HTTP)
                                                                                .scheme("bearer")
                                                                                .bearerFormat("JWT")
                                                                                .description("Insira o token JWT (obtido em /auth/login ou /auth/register) para autenticar requisições protegidas.")));
        }
}
