# Realizando a instalação do GIT

- **Duração:** `12:28`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 2

## Site oficial
`https://git-scm.com/`

## Instalação por sistema operacional

### Windows
1. Baixar o instalador em **Downloads → Windows**.
2. Durante o assistente, manter marcadas as opções **`Git Bash Here`** e **`Git GUI Here`**.
3. **Editor padrão:** o instrutor mantém o padrão (**Vim**), mas pode ser alterado.
4. **Branch padrão:** repositórios novos usam **`main`** (em vez de `master`, embora repositórios antigos ainda usem `master`).
5. **Quebra de linha (CRLF/LF):** manter a opção padrão recomendada para Windows (e LF/Unix para Linux/macOS).
6. **Gerenciador de credenciais:** manter o **Git Credential Manager Core** marcado (atualização introduzida após o Git 2.28/2.30).
7. Ao final, conferir se **Git Bash**, **Git GUI** e **Git CMD** aparecem no menu Iniciar.

### Linux (Ubuntu / Debian / WSL)
Para obter uma versão mais recente do Git via repositório oficial `git-core`:
```bash
sudo add-apt-repository ppa:git-core/ppa
sudo apt-get update
sudo apt install git
git --version
```

### macOS
Pode ser instalado via Xcode Command Line Tools ou, de forma recomendada, pelo gerenciador de pacotes **Homebrew**:
```bash
brew install git
git --version
```
