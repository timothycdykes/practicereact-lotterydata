import { useState, useEffect } from 'react'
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
    <main className="max-w-7xl mx-auto px-2 py-4 grid gap-8">
      <h1 className="text-6xl">Lottery Data</h1>
      <div className="lottery-data grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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
    </main>
  )
}

export default App
