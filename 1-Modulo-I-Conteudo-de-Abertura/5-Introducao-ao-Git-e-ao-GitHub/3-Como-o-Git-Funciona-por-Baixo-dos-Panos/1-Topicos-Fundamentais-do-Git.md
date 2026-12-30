# Tópicos fundamentais para entender o funcionamento do Git

- **Duração:** `09:56`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 3

## SHA-1 (Secure Hash Algorithm)
O **SHA-1** é o algoritmo de criptografia/hash usado pelo Git para identificar arquivos e estados de forma **única, rápida e segura**.

- Gera um conjunto fixo de **40 caracteres** (em hexadecimal).
- É **determinístico:** se você rodar o hash duas vezes sobre o **mesmo conteúdo**, ele gera exatamente o **mesmo código de 40 caracteres**.
- Qualquer alteração mínima no arquivo produz um hash completamente diferente — servindo como uma "impressão digital" do estado do arquivo.

## Prática no Git Bash
Abrindo o **Git Bash** diretamente na pasta (botão direito → *Git Bash Here*) e gerando o SHA-1 com:
```bash
openssl sha1 <arquivo>
```
Ao alterar o arquivo e rodar novamente, o hash muda; mantendo o arquivo igual, o hash se repete.
