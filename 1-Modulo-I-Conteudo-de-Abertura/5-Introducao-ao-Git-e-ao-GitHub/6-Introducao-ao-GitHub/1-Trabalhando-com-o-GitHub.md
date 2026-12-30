# Trabalhando com o GitHub

- **Duração:** `19:36`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 6

## Alinhando credenciais locais com o GitHub
Os commits gravam o **`user.name`** e o **`user.email`** configurados localmente. Para que o GitHub vincule os commits ao seu perfil corretamente, use o mesmo nome/e-mail da sua conta:

```bash
# Ver configurações atuais
git config --list

# Remover configurações antigas (se precisar corrigir)
git config --global --unset user.email
git config --global --unset user.name

# Definir novas credenciais alinhadas com o GitHub
git config --global user.email "seu_email@exemplo.com"
git config --global user.name "Seu Nome"
```

## Conectando o repositório local ao remoto (`origin`)
1. Criar um novo repositório vazio no GitHub.
2. Copiar o endereço remoto (HTTPS ou SSH).
3. Apontar o repositório local para o remoto e enviar os commits:

```bash
# Adicionar o repositório remoto com o apelido "origin"
git remote add origin <url-do-repositorio>

# Listar remotos configurados
git remote -v

# Enviar os commits da branch local para o GitHub
git push origin master   # (ou main, conforme o nome da branch padrão)
```

## Visualizando no GitHub
- Arquivos **`README.md`** são renderizados automaticamente na página principal do repositório (apresentação e documentação do projeto).
- Clicando no histórico de **Commits**, é possível inspecionar o **hash SHA-1** de cada commit, o **commit pai (parent)**, o **autor**, a **data** e exatamente quais linhas foram adicionadas ou removidas.
- Se um commit foi feito com e-mail diferente do cadastrado no GitHub, ele ainda aparece no histórico, mas sem vincular ao seu perfil/avatar.
