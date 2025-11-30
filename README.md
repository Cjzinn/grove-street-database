# 🟩 Grove Street Database (Cheat Finder)

> "All you had to do was follow the damn code, CJ!"

![Preview do Projeto](./Screenshot.png)

Você pode visualizar o layout do projeto através [deste link](https://cjzinn.github.io/grove-street-database/).

## 💻 Sobre o Projeto

Este projeto é uma aplicação web interativa que simula um **Banco de Dados da Grove Street**. Ele funciona como um buscador de códigos de trapaça (Cheats) para o jogo **GTA San Andreas**, focado em oferecer uma experiência de usuário (UX) moderna e nostálgica ao mesmo tempo.

O objetivo principal foi praticar a manipulação de **Arrays em JavaScript**, o uso de métodos como `filter()` para busca em tempo real e a interação com a **Clipboard API** (Área de transferência).

## ⚙️ Funcionalidades

* **🔍 Busca em Tempo Real:** Conforme o usuário digita, a lista é filtrada instantaneamente usando JavaScript (sem recarregar a página).
* **📋 Click to Copy:** Ao clicar em qualquer código (chip verde), ele é copiado automaticamente para a área de transferência.
* **🔔 Feedback Visual:** Um "Toast Notification" (aviso flutuante) aparece confirmando a cópia.
* **🎨 UI Imersiva:**
    * Fundo temático com sobreposição escura para legibilidade.
    * Efeito **Glassmorphism** (Vidro Fosco) nos elementos.
    * Paleta de cores fiel à identidade visual da gangue (Grove Green).
* **📱 Responsivo:** Funciona bem em diferentes tamanhos de tela.

## 🛠️ Tecnologias Utilizadas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🚀 Como testar na sua máquina

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/Cjzinn/grove-street-database.git](https://github.com/Cjzinn/grove-street-database.git)

## 🧠 Destaque do Código

Um dos pontos principais é o sistema de filtragem inteligente. O buscador não olha apenas o nome, mas também "tags" escondidas, permitindo encontrar cheats por contexto (ex: buscar "dinheiro" e achar "HESOYAM").

```javascript
// Exemplo da estrutura de dados com Tags
const cheatList = [
    { 
      code: "HESOYAM", 
      description: "Vida, Colete e $250.000", 
      tags: "dinheiro vida saude" 
    },
    // ...
];

// O filtro verifica descrição, código E tags ao mesmo tempo
const filteredList = cheatList.filter(cheat => {
    return cheat.description.toLowerCase().includes(searchTerm) || 
           cheat.code.toLowerCase().includes(searchTerm) ||
           cheat.tags.includes(searchTerm);
});