# Roleta BET: A Casa Sempre Ganha

Simulador de roleta europeia em React, com saldo fictício e gráfico da evolução do saldo a cada rodada.

**Acesse:** https://roleta-bet.netlify.app/

## Sobre o projeto

O jogador começa com $1000 fictícios, escolhe o tipo de aposta, gira a roleta e acompanha num gráfico de linha como o saldo sobe e desce ao longo das rodadas. Como na roleta europeia, a roda tem 37 casas (0 a 36), e o zero não paga nenhuma aposta externa: é ele que dá a vantagem da casa, o que o título "A Casa Sempre Ganha" e o gráfico deixam à vista com o passar das rodadas. Não há dinheiro real envolvido.

## Funcionalidades

- Roda com os 37 números na ordem da roleta europeia, desenhada com CSS e animação de giro de 4 segundos que para no número sorteado.
- Sorteio aleatório do número vencedor.
- Tipos de aposta e pagamentos:
  - Número único, de 1 a 36 (35:1)
  - Vermelho ou preto (1:1)
  - Par ou ímpar (1:1; o zero não conta)
  - Baixo (1-18) ou alto (19-36) (1:1)
  - Dúzias: 1-12, 13-24 ou 25-36 (2:1)
- Validação da aposta: opção escolhida, número no intervalo, valor maior que zero e saldo suficiente.
- Dica com a explicação de cada tipo de aposta.
- Notificações de vitória e derrota a cada rodada.
- Gráfico da evolução do saldo (Chart.js), com segmentos em verde quando o saldo sobe e em vermelho quando cai.
- Tela de fim de jogo quando o saldo zera, com opção de recomeçar.

## Tecnologias

- React 19 (Create React App)
- Chart.js + react-chartjs-2
- CSS puro para a roda, a mesa e as animações
- Deploy na Netlify

## Como rodar localmente

Pré-requisito: Node.js 18 ou superior.

```bash
git clone https://github.com/JhonathannHenrique/Roleta-BET.git
cd Roleta-BET
npm install
npm start         # http://localhost:3000
```

Para gerar a versão de produção: `npm run build`.

O projeto não usa variáveis de ambiente.

## Estrutura de pastas

```
src/
├── App.js              # título e montagem da página
├── RouletteWheel.js    # lógica do jogo, apostas, roda e gráfico
├── RouletteWheel.css   # estilos da roda, mesa, notificações e tela de fim de jogo
└── index.js            # ponto de entrada
```

## Autor

**Jhonathan Henrique** · [jhonathanhenrique.com.br](https://jhonathanhenrique.com.br) · [LinkedIn](https://www.linkedin.com/in/jhonathannhenrique/)
