# Chave SSH e Token

- **Duração:** `28:00`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 3

## Por que não se usa mais usuário + senha no GitHub?
Desde **12 de agosto de 2021**, o GitHub desativou a autenticação via usuário e senha em operações Git (por motivos de segurança). Hoje é necessário usar **Chave SSH** ou **Personal Access Token (PAT)**.

## 1. Chave SSH
Estabelece uma **conexão segura e criptografada** entre sua máquina local e o servidor do GitHub usando um par de chaves:
- **Chave privada:** permanece apenas na sua máquina (nunca compartilhe!).
- **Chave pública:** é cadastrada no GitHub em **Settings → SSH and GPG keys → New SSH key**.

Depois de configurada, é possível clonar e enviar código para repositórios via protocolo **SSH** sem precisar digitar senha/token toda vez.

```bash
# Gerar par de chaves SSH (Linux / macOS / Git Bash)
ssh-keygen -t ed25519 -C "seu_email@exemplo.com"

# Visualizar a chave pública para colar no GitHub
cat ~/.ssh/id_ed25519.pub
```

## 2. Personal Access Token (PAT)
Alternativa usada com o protocolo **HTTPS**:
1. No GitHub: **Settings → Developer settings → Personal access tokens → Generate new token**.
2. Definir um nome (nota), **data de expiração** (ex.: 30 ou 60 dias) e marcar o escopo **`repo`** para operações padrão com repositórios.
3. Copiar e guardar o token em local seguro — **ele não será exibido novamente**.
4. Ao rodar `git clone` / `git push` via **HTTPS**, o **Git Credential Manager Core** (padrão a partir do Git 2.30+) abre/solicita a autenticação e pode salvar a credencial localmente.

## Qual escolher?
- **Máquina pessoal / de uso regular:** prefira **Chave SSH** (prática e sem ficar copiando token).
- **Acesso pontual ou via HTTPS:** use **Personal Access Token** com expiração definida.
