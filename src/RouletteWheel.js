import React, { useState, useEffect } from 'react';
import './RouletteWheel.css';
import { Line } from 'react-chartjs-2';

// Import e registro dos módulos do Chart.js
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// --- COMPONENTES AUXILIARES ---

// Componente para as notificações (pop-ups)
const Notification = ({ message, type }) => {
  if (!message) return null;

  // A animação de saída é controlada apenas pelo CSS
  return (
    <div className={`notification-popup ${type}`}>
      {message}
    </div>
  );
};

// Componente para a tela de Game Over
const GameOverScreen = ({ onReset }) => {
  return (
    <div className="game-over-overlay">
      <div className="game-over-content">
        <h1>Fim de Jogo</h1>
        <p>Você perdeu todo o seu dinheiro.</p>
        <button onClick={onReset}>Jogar Novamente</button>
      </div>
    </div>
  );
};


// --- COMPONENTE PRINCIPAL DA ROLETA ---

const RouletteWheel = () => {
  // --- ESTADOS DO COMPONENTE ---
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [balance, setBalance] = useState(1000);
  const [betAmount, setBetAmount] = useState(0);
  const [betOption, setBetOption] = useState('number');
  const [betDetails, setBetDetails] = useState(null);
  const [balanceHistory, setBalanceHistory] = useState([1000]);
  const [notification, setNotification] = useState({ message: '', type: '' });
  const [isGameOver, setIsGameOver] = useState(false);

  // --- DADOS DA ROLETA ---
  const numbers2 = [
    { number: 0, color: "green" }, { number: 32, color: "red" }, { number: 15, color: "black" },
    { number: 19, color: "red" }, { number: 4, color: "black" }, { number: 21, color: "red" },
    { number: 2, color: "black" }, { number: 25, color: "red" }, { number: 17, color: "black" },
    { number: 34, color: "red" }, { number: 6, color: "black" }, { number: 27, color: "red" },
    { number: 13, color: "black" }, { number: 36, color: "red" }, { number: 11, color: "black" },
    { number: 30, color: "red" }, { number: 8, color: "black" }, { number: 23, color: "red" },
    { number: 10, color: "black" }, { number: 5, color: "red" }, { number: 24, color: "black" },
    { number: 16, color: "red" }, { number: 33, color: "black" }, { number: 1, color: "red" },
    { number: 20, color: "black" }, { number: 14, color: "red" }, { number: 31, color: "black" },
    { number: 9, color: "red" }, { number: 22, color: "black" }, { number: 18, color: "red" },
    { number: 29, color: "black" }, { number: 7, color: "red" }, { number: 28, color: "black" },
    { number: 12, color: "red" }, { number: 35, color: "black" }, { number: 3, color: "red" },
    { number: 26, color: "black" },
  ];

  // --- FUNÇÕES DO JOGO ---

  // Função para exibir notificações
  const showNotification = (message, type = 'loss', duration = 3000) => {
    setNotification({ message, type });
    // Esconde a notificação após a duração
    setTimeout(() => {
      setNotification({ message: '', type: '' });
    }, duration);
  };

  const placeBet = () => {
    if (betDetails === null || betDetails === "") {
      showNotification('Por favor, escolha uma opção de aposta válida.');
      return;
    }
    if (betAmount <= 0) {
      showNotification('O valor da aposta deve ser maior que zero.');
      return;
    }
    if (betAmount > balance) {
      showNotification('Você não tem saldo suficiente para esta aposta.');
      return;
    }
    spinWheel();
  };

  const spinWheel = () => {
    setIsSpinning(true);

    const winningIndex = Math.floor(Math.random() * numbers2.length);
    const winningData = numbers2[winningIndex];
    const winningNumber = winningData.number;

    setTimeout(() => {
      let winnings = 0; // Representa o retorno total (aposta + lucro)
      const redNumbers = numbers2.filter(n => n.color === 'red').map(n => n.number);
      const blackNumbers = numbers2.filter(n => n.color === 'black').map(n => n.number);

      // Lógica de cálculo dos ganhos
      if (betOption === 'number' && betDetails === winningNumber) {
        winnings = betAmount * 36;
      } else if (betOption === 'redBlack') {
        if ((betDetails === 'red' && redNumbers.includes(winningNumber)) ||
          (betDetails === 'black' && blackNumbers.includes(winningNumber))) {
          winnings = betAmount * 2;
        }
      } else if (betOption === 'evenOdd') {
        if ((betDetails === 'even' && winningNumber % 2 === 0 && winningNumber !== 0) ||
          (betDetails === 'odd' && winningNumber % 2 !== 0)) {
          winnings = betAmount * 2;
        }
      } else if (betOption === 'lowHigh') {
        if ((betDetails === 'low' && winningNumber >= 1 && winningNumber <= 18) ||
          (betDetails === 'high' && winningNumber >= 19 && winningNumber <= 36)) {
          winnings = betAmount * 2;
        }
      } else if (betOption === 'dozen') {
        if ((betDetails === 'dozen1' && winningNumber >= 1 && winningNumber <= 12) ||
          (betDetails === 'dozen2' && winningNumber >= 13 && winningNumber <= 24) ||
          (betDetails === 'dozen3' && winningNumber >= 25 && winningNumber <= 36)) {
          winnings = betAmount * 3;
        }
      }

      const finalBalance = balance - betAmount + winnings;

      setBalance(finalBalance);
      setBalanceHistory(prevHistory => [...prevHistory, finalBalance]);
      setSelectedNumber(winningNumber);
      setIsSpinning(false);

      if (winnings > 0) {
        const profit = winnings - betAmount;
        showNotification(`Parabéns! Você ganhou $${profit}!`, 'win');
      } else {
        showNotification('Você perdeu esta rodada. Mais sorte da próxima vez!', 'loss');
      }

    }, 2500);
  };

  // Efeito que observa o saldo para acionar o "Game Over"
  useEffect(() => {
    if (balance <= 0 && !isSpinning) {
      setIsGameOver(true);
    }
  }, [balance, isSpinning]);

  // Função para reiniciar o jogo a partir da tela de Game Over
  const resetGame = () => {
    setBalance(1000);
    setBalanceHistory([1000]);
    setSelectedNumber(null);
    setBetAmount(0);
    setBetDetails(null);
    setIsGameOver(false);
  };

  // --- COMPONENTE DO GRÁFICO ---
  const ChartComponent = () => {
    const labels = Array.from(
      { length: balanceHistory.length },
      (_, i) => `Rodada ${i}`
    );

    // Cores dos segmentos (linha)
    const segment = {
      borderColor: (ctx) => {
        const i = ctx.p0DataIndex;
        const curr = balanceHistory[i];
        const next = balanceHistory[i + 1];

        if (next === undefined) return "gray";
        return next > curr ? "green" : "red";
      }
    };

    // Cor das bolinhas (pontos)
    const pointBorderColor = balanceHistory.map((value, i) => {
      if (i === 0) return "gray"; // primeiro ponto não tem variação

      const prev = balanceHistory[i - 1];
      return value > prev ? "green" : "red";
    });

    const data = {
      labels,
      datasets: [
        {
          label: "Histórico de Saldo",
          data: balanceHistory,
          borderWidth: 2,
          segment,

          pointRadius: 3,
          pointBackgroundColor: "black",
          pointBorderColor,
          pointBorderWidth: 2,
        },
      ],
    };

    const options = {
      responsive: true,
      plugins: {
        legend: { position: "top" },
        title: { display: true, text: "Evolução do Saldo" },
      },
      scales: {
        x: { title: { display: true, } },
        y: { title: { display: true, text: "Saldo ($)" } },
      },
    };

    return <Line data={data} options={options} />;
  };




  // --- RENDERIZAÇÃO DO COMPONENTE ---
  return (
    <div className="roulette-container">
      {isGameOver && <GameOverScreen onReset={resetGame} />}
      <Notification message={notification.message} type={notification.type} />

      <div className="betting-panel-container">
        <div className="betting-panel">
          <h2>Faça sua Aposta</h2>
          <select onChange={(e) => { setBetOption(e.target.value); setBetDetails(null); }} value={betOption} disabled={isSpinning}>
            <option value="number">Número Único (35:1)</option>
            <option value="redBlack">Vermelho/Preto (1:1)</option>
            <option value="evenOdd">Par/Ímpar (1:1)</option>
            <option value="lowHigh">1-18 / 19-36 (1:1)</option>
            <option value="dozen">Dúzias (2:1)</option>
          </select>
          {betOption === 'number' && (
            <input
              type="number"
              placeholder="Aposte em um número (0-36)"
              onChange={(e) => setBetDetails(parseInt(e.target.value, 10))}
              min="0"
              max="36"
            />
          )}
          {betOption === 'redBlack' && (
            <select onChange={(e) => setBetDetails(e.target.value)} disabled={isSpinning} defaultValue="">
              <option value="" disabled>Escolha uma cor</option>
              <option value="red">Vermelho</option>
              <option value="black">Preto</option>
            </select>
          )}
          {betOption === 'evenOdd' && (
            <select onChange={(e) => setBetDetails(e.target.value)} disabled={isSpinning} defaultValue="">
              <option value="" disabled>Escolha uma opção</option>
              <option value="even">Par</option>
              <option value="odd">Ímpar</option>
            </select>
          )}
          {betOption === 'lowHigh' && (
            <select onChange={(e) => setBetDetails(e.target.value)} disabled={isSpinning} defaultValue="">
              <option value="" disabled>Escolha uma opção</option>
              <option value="low">1-18</option>
              <option value="high">19-36</option>
            </select>
          )}
          {betOption === 'dozen' && (
            <select onChange={(e) => setBetDetails(e.target.value)} disabled={isSpinning} defaultValue="">
              <option value="" disabled>Escolha uma dúzia</option>
              <option value="dozen1">1ª Dúzia (1-12)</option>
              <option value="dozen2">2ª Dúzia (13-24)</option>
              <option value="dozen3">3ª Dúzia (25-36)</option>
            </select>
          )}
          <input
            type="number"
            placeholder="Valor da Aposta"
            value={betAmount || ''}
            onChange={(e) => setBetAmount(parseInt(e.target.value) || 0)}
            disabled={isSpinning}
          />
          <button onClick={placeBet} disabled={isSpinning || betAmount <= 0}>
            {isSpinning ? 'Girando...' : 'Apostar & Girar'}
          </button>
        </div>
        <div className="balance-info">
          <h3>Saldo: ${balance}</h3>
        </div>
        {selectedNumber !== null && !isSpinning && (
          <div className="result">
            O número sorteado é: <strong>{selectedNumber}</strong>
          </div>
        )}
      </div>

      <div className="poker-table">
        <div className="main-content">
          <div className={`wheel ${isSpinning ? 'spinning' : ''}`}>
            {numbers2.map((item, index) => (
              <div
                key={item.number}
                className="wheel-segment"
                style={{
                  transform: `rotate(${(360 / numbers2.length) * index}deg)`,
                  backgroundColor: item.color,
                }}
              >
                <span className="wheel-number" style={{ transform: `rotate(-90deg) translateX(170px)` }}>
                  {item.number}
                </span>
              </div>
            ))}
            <div className="wheel-center"></div>
          </div>
          <div className="indicator"></div>
        </div>

        <div className="chart-container">
          <ChartComponent />
        </div>
      </div>
    </div>
  );
};

export default RouletteWheel;