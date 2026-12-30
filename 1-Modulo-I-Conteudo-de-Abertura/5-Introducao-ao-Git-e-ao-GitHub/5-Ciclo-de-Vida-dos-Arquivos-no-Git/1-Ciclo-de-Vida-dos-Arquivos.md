# Passo a passo no ciclo de vida dos arquivos no Git

- **Duração:** `24:08`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 5

## Os estados de um arquivo no Git

| Estado | Significado |
|---|---|
| **Untracked** | Arquivo novo, recém-criado — o Git ainda **não** o monitora. |
| **Unmodified** | Arquivo já rastreado pelo Git e **sem alterações** desde o último commit. |
| **Modified** | Arquivo rastreado que sofreu alterações, ainda não preparadas para commit. |
| **Staged** | Arquivo na *staging area* (analogia do instrutor: *"bastidores do palco"*), pronto para entrar no próximo commit. |

## Fluxo de transição
```text
Untracked ──(git add)──▶ Staged ──(git commit)──▶ Unmodified
                           ▲                          │
                           │ (git add)     (editar)   ▼
                           └────────────────────── Modified
```

- **`git status`:** mostra em qual estado cada arquivo está no repositório.
- **`git add <arquivo>`** (ou `git add *`): move arquivos *untracked* ou *modified* para a área **staged**.
- **`git commit -m "mensagem"`:** gera um *snapshot* (foto) da área *staged* no **repositório local** — e os arquivos voltam ao estado **unmodified**.
- **`git push`:** envia os commits do repositório **local** para o repositório **remoto** (ex.: GitHub).
