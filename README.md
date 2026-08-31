<div align="center">
  <h1>Trabalho de Back-End</h1>
  <h4>Professor: Cloves Rocha</h4>

   <table>
    <tr>
      <td align="center">
        <a href="https://github.com/profclovesrocha">
          <img src="https://avatars.githubusercontent.com/u/263961227?v=4" width="100px;" alt="Cloves Rocha"/><br />
          <sub><b>Cloves Rocha</b></sub>
        </a>
      </td>
    </tr>
  </table>

<br><br>

<h4>Turma: SI 4°P manhã</h4>
<h4>Sistema: QuickStore (Ecommerce)</h4>
<h4>Equipe:</h4>
<center>
  <table width="100%" align="center">
    <tr>
      <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/rebecc11">
          <img src="https://avatars.githubusercontent.com/u/229762916?v=4" width="100px;" alt="Alexandre" style="border-radius: 10px;"/><br />
          <sub><b>Alexandre Costa<br>Mafra II</b></sub><br />
          <sub>Matrícula: 01784385</sub>
        </a>
        </td>
     <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/moraesarthur933-dev">
          <img src="https://avatars.githubusercontent.com/u/242525379?v=4" width="100px;" alt="Arthur" style="border-radius: 10px;"/><br />
          <sub><b>Arthur Moraes<br>de Souza</b></sub><br />
          <sub>Matrícula:01866154</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/GabrielCaricchio">
          <img src="https://avatars.githubusercontent.com/u/235008081?v=4" width="100px;" alt="Gabriel Arruda" style="border-radius: 10px;"/><br />
          <sub><b>Gabriel Arruda<br>Caricchio</b></sub><br />
          <sub>Matrícula: 01824947</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/jonapro23">
          <img src="https://avatars.githubusercontent.com/u/212283394?v=4" width="100px;" alt="Jonathan" style="border-radius: 10px;"/><br />
          <sub><b>Jonathan Freitas<br>de Campos</b></sub><br />
          <sub>Matrícula: 018011266</sub>
        </a>
      </td>
    </tr>
    <tr>
<td align="center" valign="top" colspan="4" width="33.3%">
        <a href="https://github.com/kauavcorreia">
          <img src="https://avatars.githubusercontent.com/u/228385688?v=4" width="100px;" alt="Kauã" style="border-radius: 10px;"/><br />
          <sub><b>Kauã Vinicius<br>Correia</b></sub><br />
          <sub>Matrícula: 01814902</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="4" width="33.3%">
        <a href="https://github.com/marcosmatheus1828-dotcom">
          <img src="https://avatars.githubusercontent.com/u/228708069?v=4" width="100px;" alt="Marcos" style="border-radius: 10px;"/><br />
          <sub><b>Marcos Matheus<br>Gomes Nerys</b></sub><br />
          <sub>Matrícula: 01779978</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="4" width="33.3%">
        <a href="https://github.com/joaomarcosrodriguesdemelo38-coder">
          <img src="https://avatars.githubusercontent.com/u/237766111?v=4" width="100px;" alt="João" style="border-radius: 10px;"/><br />
          <sub><b>João Marcos<br>Rodrigues de Melo</b></sub><br />
          <sub>Matrícula: 01786534 </sub>
        </a>
      </td>
    </tr>
  </table>
</div>

<br>

# 🛍️ QuickStore — E-Commerce Marketplace (Spring Boot + React + Docker)

> Projeto desenvolvido como trabalho de Bacharelado em Sistemas de Informação (SI4). Uma plataforma de e-commerce completa no modelo do Mercado Livre, construída com arquitetura MVC em camadas, boas práticas de código limpo e 100% conteinerizada com Docker Compose.

---

## 🚀 Como Iniciar em 1 Comando

```bash
docker compose up --build -d
```

- 🛍️ **Frontend (React + TS):** [http://localhost:5173](http://localhost:5173)
- ⚙️ **Backend API (Spring Boot):** [http://localhost:8080/api](http://localhost:8080/api)
- 📖 **Swagger OpenAPI UI:** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- 🔑 **Usuários de Teste (Seeds):**
  - **Cliente:** `cliente@quickstore.com` | Senha: `123456`
  - **Administrador:** `admin@quickstore.com` | Senha: `admin123`

---

## 📚 Documentações do Projeto

Para entender tudo sobre o funcionamento, arquitetura e código:

1. 📘 [**MANUAL_DO_SISTEMA.md**](./MANUAL_DO_SISTEMA.md) — Manual completo: Arquitetura, componentes e conectores (C&C), sincronismo/assincronismo, segurança, vantagens das tecnologias e roadmap.
2. 🚀 [**GUIA_BACKEND.md**](./quickstore_backend/GUIA_BACKEND.md) — Guia didático do Spring Boot, anotações, injeção de dependências e comparativo com Python/Flask.
3. ⚛️ [**GUIA_FRONTEND.md**](./quickstore_frontend/GUIA_FRONTEND.md) — Guia do React, TypeScript, Hooks (`useState`, `useEffect`, `useContext`) e consumo de APIs com Axios.
4. 🐳 [**GUIA_DOCKER.md**](./GUIA_DOCKER.md) — Guia de comandos Docker Compose, gerenciamento de containers e variáveis de ambiente no `.env`.

---

## 🧱 Arquitetura dos Containers

```text
┌─────────────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
│   quickstore-frontend   │      │   quickstore-backend    │      │   quickstore-postgres   │
│   (React + TS + Nginx)  │ ───► │  (Spring Boot 3 / Java) │ ───► │   (PostgreSQL 16 DB)    │
│      Porta: 5173        │ REST │       Porta: 8080       │ JDBC │       Porta: 5432       │
└─────────────────────────┘      └─────────────────────────┘      └─────────────────────────┘
```
