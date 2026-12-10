import { useState, useEffect } from 'react'
import './App.css'
import { WinningNumbersCard } from './components/WinningNumbersCard';

function App() {
  
  const [lotteryData, setLotteryData] = useState([]);

  useEffect(() => {
    fetch('/data.json')
    .then(response => response.json())
    .then(data => setLotteryData(data))
    .catch(error => console.error('Error loading data', error));
  }, []);

  return (
    <>
      <h1>Lottery Data</h1>
      <div className="lottery-data">
        {
        lotteryData.slice(0,100).map((lottery) => (
          <WinningNumbersCard
          key={lottery[":id"]}
          winningNumbers={lottery.winning_numbers}
          drawDate={lottery.draw_date}
          />
        ))
      }
      </div>
    </>
  )
}

export default App
