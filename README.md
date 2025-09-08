# Desafio Técnico - Abrigo de Animais (DB START)

Este projeto foi desenvolvido como parte do processo seletivo para o programa de estágio **DB START**. O objetivo é simular a lógica de adoção de animais de um abrigo, aplicando um conjunto específico de regras de negócio para determinar qual pessoa candidata está apta a adotar cada animal.

## 📖 Sobre o Desafio

A aplicação consiste em uma classe `AbrigoAnimais` que recebe como entrada os brinquedos oferecidos por duas pessoas e uma lista ordenada de animais para adoção. O sistema processa cada animal sequencialmente e, com base nas regras, determina o destino de cada um: `pessoa 1`, `pessoa 2` ou de volta para o `abrigo`.

## 📜 Regras de Negócio

A lógica de adoção foi implementada seguindo estritamente as seguintes regras:

1.  **Adoção por Brinquedos:** O animal vai para a pessoa que mostrar **todos** os seus brinquedos favoritos na **ordem correta**.
2.  **Brinquedos Intercalados:** A pessoa pode mostrar outros brinquedos que não são os favoritos do animal, desde que os favoritos apareçam na sequência esperada.
3.  **Exclusividade dos Gatos:** Gatos não dividem seus brinquedos. Uma vez que um gato é adotado, seus brinquedos favoritos são "consumidos" e não podem ser usados para atrair outros animais.
4.  **Empate:** Se ambas as pessoas atenderem às condições de adoção para o mesmo animal, nenhuma delas fica com ele (o animal volta para o abrigo).
5.  **Limite de Adoção:** Uma pessoa não pode adotar mais de três animais.
6.  **Regra Especial do "Loco":** O jabuti Loco não se importa com a ordem dos seus brinquedos, mas só aceita ser adotado por alguém que **já tenha adotado outro animal** como companhia.

## ⚙️ Solução Proposta

A solução foi estruturada utilizando conceitos de Programação Orientada a Objetos em JavaScript para garantir um código modular, organizado e de fácil manutenção.

-   **Classe `AbrigoAnimais`**: Centraliza toda a lógica do negócio.
    -   O método principal `encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais)` serve como a interface pública da classe. Ele recebe os dados de entrada e retorna um objeto com o resultado.
    -   **Entrada**: Três strings separadas por vírgula.
    -   **Saída**: Um objeto no formato `{ lista: string[], erro: string | null }`. A `lista` contém o destino de cada animal e é retornada em **ordem alfabética**. O campo `erro` é preenchido caso uma entrada inválida (ex: nome de animal inexistente) seja fornecida.
-   **Métodos Auxiliares**: A classe possui métodos que separam as responsabilidades, como `validaAnimalParaPessoa`, `verificaBrinquedosNaOrdem`, `retirarBrinquedosDoGato`, entre outros, tornando o código mais limpo e testável.

## 🛠️ Tecnologias Utilizadas

-   **Node.js:** Ambiente de execução para o JavaScript.
-   **JavaScript (ES6+):** Linguagem principal do desafio, utilizando recursos modernos da linguagem.
-   **Jest:** Framework de testes para garantir a corretude e a robustez da implementação das regras de negócio.

## 🚀 Como Executar o Projeto

Siga os passos abaixo para instalar as dependências e rodar a suíte de testes.

### Pré-requisitos

-   [Node.js](https://nodejs.org/) (versão 16 ou superior)
-   [npm](https://www.npmjs.com/) (geralmente instalado junto com o Node.js)

### Instalação

1.  Clone o repositório para a sua máquina local:
    ```sh
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    ```
2.  Navegue até o diretório do projeto:
    ```sh
    cd seu-repositorio
    ```
3.  Instale as dependências do projeto (incluindo o Jest):
    ```sh
    npm install
    ```

### Executando os Testes

Para verificar se todas as regras de negócio foram implementadas corretamente, execute o seguinte comando no seu terminal:

```sh
npm test
```
A execução dos testes validará todos os cenários propostos no desafio. O resultado esperado é a aprovação de toda a suíte de testes, como no exemplo abaixo:
```sh
PASS  ./abrigo-animais.test.js
  Abrigo de Animais
    ✓ Deve rejeitar animal inválido (2ms)
    ✓ Deve encontrar pessoa para um animal (1ms)
    ✓ Deve encontrar pessoa para um animal intercalando brinquedos

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
Snapshots:   0 total
Time:        0.186 s
Ran all test suites.
```
### 👨‍💻 Autor
**Pedro Henrique Gomes Mello**
* [Linkedin](https://linkedin.com/in/pedrohgmello)
