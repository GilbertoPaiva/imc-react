# Calculadora de IMC (React)

Aplicação simples em React/Vite para calcular IMC (Índice de Massa Corporal) e exibir a classificação.

## Requisitos
- Node.js 18+
- npm

## Instalação
```bash
npm install
```

## Executar em desenvolvimento
```bash
npm run dev
```
Abra o endereço informado pelo Vite (geralmente http://localhost:5173).

## Uso
1. Informe altura em metros (ex.: 1,75) e peso em kg (ex.: 72,5).
2. Clique em "Calcular IMC".
3. O app mostra o IMC calculado e a classificação, além de uma tabela de referência.

## Estrutura
- src/App.jsx: lógica de cálculo e UI.
- src/App.css e src/index.css: estilos.
- src/main.jsx: bootstrap React.

## Observações
- Formulário com validação simples (campos obrigatórios); botão desabilita quando faltam dados.
- UX/UI mínima: tipografia legível, cards, foco/hover e layout responsivo.
