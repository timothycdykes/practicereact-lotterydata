import { useState, useEffect } from 'react'
import { WinningNumbersCard } from './components/WinningNumbersCard';

function App() {

  const [lotteryData, setLotteryData] = useState([]);

  // get the data
  useEffect(() => {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => setLotteryData(data))
      .catch(error => console.error('Error loading data', error));
  }, []);

  // variable for pagination used in slice and to calculate ceiling
  const [floor, setFloor] = useState(0);

  // when the user clicks the pagination buttons, handle paging
  const handlePage = (where) => {

    // used to do the maths, set at the end of the function
    let calculatedFloor = floor;

    // if a negative value is passed, page down
    if (where < 0) {

      // if -100 would take it 0 or below
      if ((calculatedFloor - 100) <= 0) {
        // then make it 0 (can't have -1 page)
        calculatedFloor = 0;
      } else {
        // otherwise minus 100 is safe
        calculatedFloor -= 100;
      }

      // if non-negative value is passes, page up
    } else {

      // if the new floor would exceed our data length
      if ((calculatedFloor + 100) >= lotteryData.length) {
        // we top out at 100 less than the data length
        calculatedFloor = lotteryData.length - 100;
      } else {
        // otherwise add 100 is safe
        calculatedFloor += 100;
      }
    }

    // set the floor value
    setFloor(calculatedFloor);
  }

  // calculate the ceiling value
  let ceiling = Math.min(floor + 100, lotteryData.length);

  return (
    <main className="max-w-7xl mx-auto px-2 py-4 grid gap-8">
      <h1 className="text-6xl">Lottery Data</h1>
      <div className="lottery-data grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* populate the page with winning number cards */}
        {
          lotteryData.slice(floor, ceiling).map((lottery) => (
            <WinningNumbersCard
              key={lottery[":id"]}
              winningNumbers={lottery.winning_numbers}
              drawDate={lottery.draw_date}
            />
          ))
        }
      </div>
      {/* pagination controls, buttons disable if they would take the floor or ceiling outside of the range */}
      <div className="flex flex-row flex-wrap gap-4 justify-center items-center">
        <p className="w-full text-center">Showing {floor + 1} - {ceiling} of {lotteryData.length}</p>
        <button onClick={() => handlePage(-1)} disabled={(floor - 100) < 0} className="bg-primary text-surface font-bold px-4 py-2 rounded cursor-pointer transition-transform duration-300 hover:motion-safe:scale-110 disabled:cursor-not-allowed disabled:hover:scale-100">Prev</button>
        <button onClick={() => handlePage(1)} disabled={ceiling === lotteryData.length} className="bg-primary text-surface font-bold px-4 py-2 rounded cursor-pointer transition-transform duration-300 hover:motion-safe:scale-110 disabled:cursor-not-allowed disabled:hover:scale-100">Next</button>
      </div>
    </main>
  )
}

export default App
