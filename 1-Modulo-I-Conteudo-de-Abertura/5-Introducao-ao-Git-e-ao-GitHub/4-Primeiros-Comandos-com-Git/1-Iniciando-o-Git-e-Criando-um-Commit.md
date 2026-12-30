# Iniciando o Git e criando um commit

- **Duração:** `19:30`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 4

## Primeiros comandos do Git

```bash
# Criar e entrar na pasta do projeto
mkdir livro-receitas
cd livro-receitas

# Inicializar um repositório Git local (cria a pasta oculta .git)
git init

# Ver arquivos e pastas ocultos (incluindo .git)
ls -a

# Configurar identidade do autor dos commits (apenas uma vez por máquina)
git config --global user.email "seu_email@exemplo.com"
git config --global user.name "Seu Nome"

# Adicionar arquivos à área de preparação (staging)
git add *

# Criar o primeiro commit com uma mensagem descritiva
git commit -m "commit inicial"
```

## Noções básicas de Markdown (`.md`)
**Markdown** é uma forma simples e legível de escrever documentos estruturados (que podem ser convertidos em HTML):
- `# Título` (`<h1>`), `## Subtítulo` (`<h2>`), `### Seção` (`<h3>`)
- `**negrito**`
- `_itálico_` ou `*itálico*`
- Listas com `-` ou `*`
- Blocos de código com crases triplas (`` ``` ``)
