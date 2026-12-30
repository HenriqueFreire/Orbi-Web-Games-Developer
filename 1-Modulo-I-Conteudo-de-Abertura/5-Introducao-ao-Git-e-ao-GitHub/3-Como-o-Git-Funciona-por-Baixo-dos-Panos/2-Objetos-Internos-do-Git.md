# Objetos internos do Git

- **Duração:** `14:36`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 3

## Os 3 objetos internos fundamentais

### 1. Blob (*Binary Large Object*)
- Representa o **conteúdo** de um arquivo (sem o nome do arquivo).
- Guarda metadados internos: tipo (`blob`), tamanho em bytes, caractere nulo (`\0`) e o conteúdo.
- O hash **SHA-1** é calculado sobre esse formato completo (`blob <tamanho>\0<conteúdo>`).

### 2. Tree (Árvore)
- Funciona como um **diretório**: armazena os **nomes dos arquivos**, permissões/metadados e **aponta para blobs** (arquivos) ou para **outras trees** (subpastas).
- Também possui seu próprio hash **SHA-1**, que depende diretamente dos hashes dos itens para os quais ela aponta.

### 3. Commit
- É o objeto que une tudo em um ponto específico da história do projeto:
  - Aponta para uma **tree** (estado completo do projeto naquele momento);
  - Aponta para o **commit pai** (*parent*), formando uma cadeia/histórico;
  - Registra **autor**, **data/hora (timestamp)** e **mensagem**.
- Também possui um hash **SHA-1 único**.

## Por que essa estrutura torna o Git seguro e confiável?
Como um objeto aponta para o hash do outro (**Commit → Tree → Blob** e **Commit → Commit pai**), **alterar um único byte** em qualquer arquivo muda o SHA-1 do *blob*, o que muda o da *tree* e o de todos os *commits* seguintes. Isso garante integridade do histórico e permite que o Git seja **distribuído** com segurança.
