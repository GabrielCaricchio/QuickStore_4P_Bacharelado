package com.example.quickstore.infraestructure.seed;

import com.example.quickstore.domain.product.Product;
import com.example.quickstore.domain.user.User;
import com.example.quickstore.repositories.ProductRepository;
import com.example.quickstore.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            Product fone = new Product(
                    null,
                    "Fone Bluetooth Pro Wireless",
                    89.90,
                    "Fone de ouvido Bluetooth sem fio com cancelamento de ruído passivo, graves profundos, microfone integrado e bateria de até 20 horas. Perfeito para o dia a dia e esportes.",
                    "Eletrônicos",
                    "/fone.jpg",
                    4.8,
                    128
            );

            Product smartwatch = new Product(
                    null,
                    "Smartwatch Ultra Fitness",
                    199.90,
                    "Relógio inteligente com monitor cardíaco, contador de passos, oxigenação no sangue, GPS e resistência à água IP68. Conectividade iOS e Android.",
                    "Wearables",
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
                    4.9,
                    94
            );

            Product teclado = new Product(
                    null,
                    "Teclado Mecânico RGB Gamer",
                    249.00,
                    "Teclado mecânico switch azul com iluminação RGB personalizável, anti-ghosting em todas as teclas e cabo trançado reforçado.",
                    "Periféricos",
                    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
                    4.7,
                    76
            );

            Product mouse = new Product(
                    null,
                    "Mouse Gamer Precision 12000 DPI",
                    119.50,
                    "Mouse ergonômico para jogos com sensor óptico de alta precisão de 12.000 DPI, 7 botões programáveis e iluminação Chroma RGB.",
                    "Periféricos",
                    "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=80",
                    4.6,
                    52
            );

            Product caixaSom = new Product(
                    null,
                    "Caixa de Som Portátil Bluetooth 30W",
                    159.90,
                    "Caixa de som potente à prova de respingos d'água com bateria de 12 horas, reforço de graves Bass Boost e pareamento estéreo.",
                    "Áudio",
                    "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80",
                    4.8,
                    110
            );

            productRepository.saveAll(List.of(fone, smartwatch, teclado, mouse, caixaSom));
        }

        if (userRepository.count() == 0) {
            User demoUser = new User();
            demoUser.setName("Usuário Demo");
            demoUser.setEmail("demo@quickstore.com");
            demoUser.setPassword(passwordEncoder.encode("senha123@"));
            userRepository.save(demoUser);
        }
    }
}
