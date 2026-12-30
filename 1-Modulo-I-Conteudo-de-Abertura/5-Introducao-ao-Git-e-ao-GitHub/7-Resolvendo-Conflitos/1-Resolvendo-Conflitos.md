# Como os conflitos acontecem no GitHub e como resolvê-los

- **Duração:** `19:22`
- **Instrutor:** Otávio Reis
- **Curso:** Introdução ao Git e ao GitHub — Aula 7

## Por que conflitos acontecem?
Quando duas pessoas (ou dois ambientes diferentes) alteram a **mesma linha** do **mesmo arquivo** e tentam sincronizar com o repositório remoto via `git push` / `git pull`.

Como o Git não sabe qual versão deve prevalecer automaticamente, ele interrompe a mesclagem e marca o arquivo para você **decidir manualmente**.

## Entendendo as marcações de conflito
Ao abrir o arquivo com conflito em um editor de texto/código:

```text
<<<<<<< HEAD
(sua versão local)
=======
(versão que veio do repositório remoto)
>>>>>>> <hash-do-commit>
```

## Passo a passo para resolver um conflito
1. **Sincronizar** com o remoto: `git pull origin <branch>`.
2. **Abrir** o arquivo indicado pelo Git no editor de código.
3. **Escolher** qual trecho manter (o local, o remoto ou uma combinação dos dois).
4. **Apagar** os marcadores `<<<<<<<`, `=======` e `>>>>>>>`.
5. **Salvar** o arquivo, adicionar (`git add <arquivo>`), commitar (`git commit -m "resolve conflito"`) e enviar (`git push origin <branch>`).

## `git clone` vs baixar `.zip`
- **`git clone <url>`:** baixa o projeto **já como um repositório Git completo** (com a pasta oculta `.git`, todo o histórico e o remoto `origin` configurado).
- **Download `.zip`:** baixa apenas os arquivos estáticos, sem histórico nem vínculo com o repositório remoto.
