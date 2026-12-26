# Portfólio pessoal — GitHub Pages

Site estático responsivo com tema dark, idioma PT-BR/EN, projetos editáveis e integração com a API pública do GitHub.

## 1. Personalize seus dados

Abra `assets/js/config.js` e altere:

- `name`: nome exibido no perfil.
- `githubUsername`: seu usuário do GitHub (sem `@`).
- `email`: seu e-mail de contato.
- `projects`: links, descrições, tecnologias e status dos projetos.

Os links conhecidos do ALTERAÇÕES WMS e Manual de Operação já estão preenchidos. Para os demais projetos, adicione a URL pública quando estiver disponível. Não deixe `SEU_USUARIO_GITHUB` como está.

## 2. Publicar no GitHub Pages

1. Crie um repositório chamado `SEU_USUARIO.github.io` (substitua pelo seu usuário).
2. Envie todos os arquivos e pastas deste pacote para a raiz do repositório.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde a publicação. Seu site ficará disponível em `https://SEU_USUARIO.github.io/`.

Também funciona em um repositório comum, mas a URL será `https://SEU_USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## 3. Como funciona a integração GitHub

O site consulta `https://api.github.com/users/USUARIO` e a lista de repositórios públicos. Não precisa de token para uso público básico. A API tem limite de requisições para visitantes não autenticados; se o limite for atingido, as informações podem aparecer temporariamente indisponíveis.

## 4. Atualizações

- O ano do rodapé é obtido automaticamente pelo navegador.
- A preferência de idioma fica salva no navegador.
- Os projetos são editados em `assets/js/config.js`.
- Não é necessário PHP, banco de dados ou build.

## Estrutura

```text
/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── app.js
        └── config.js
```
