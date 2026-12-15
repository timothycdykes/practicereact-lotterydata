import { useState, useEffect } from 'react'
import { WinningNumbersCard } from './components/WinningNumbersCard';
import Layout from './components/layout/Layout';

function App() {

  // get the data
  const [lotteryData, setLotteryData] = useState([]);
  useEffect(() => {
    fetch('/data.json')
      .then(response => response.json())
      .then(data => setLotteryData(data))
      .catch(error => console.error('Error loading data', error));
  }, []);

  // allow the user to select page sizes, default 24
  const pageSizes = [12, 24, 48, 64, 80, 100, 256];

  const [userSelectedPageSize, setUserSelectedPageSize] = useState(24);

  // handle the select field changing
  const handlePageSizeChange = (e) => {
    e.preventDefault();
    // Parse as integer to prevent string concatenation on numbers
    let parsedValue = parseInt(e.target.value, 10);
    setUserSelectedPageSize(parsedValue);
    setFloor(0);
  }

  // variable for pagination used in slice and to calculate ceiling
  const [floor, setFloor] = useState(0);

  // when the user clicks the pagination buttons, handle paging
  const handlePage = (where) => {

    // used to do the maths, set at the end of the function
    let calculatedFloor = floor;

    // if a negative value is passed, page down
    if (where < 0) {

      // if -userSelectedPageSize would take it 0 or below
      if ((calculatedFloor - userSelectedPageSize) <= 0) {
        // then make it 0 (can't have -1 page)
        calculatedFloor = 0;
      } else {
        // otherwise minus userSelectedPageSize is safe
        calculatedFloor -= userSelectedPageSize;
      }

      // if non-negative value is passes, page up
    } else if (where > 0) {

      // if the new floor would exceed our data length
      if ((calculatedFloor + userSelectedPageSize) >= lotteryData.length) {
        // we top out at userSelectedPageSize less than the data length
        calculatedFloor = lotteryData.length - userSelectedPageSize;
      } else {
        // otherwise add userSelectedPageSize is safe
        calculatedFloor += userSelectedPageSize;
      }
    } else {
      calculatedFloor = 0;
    }

    // set the floor value
    setFloor(calculatedFloor);

    // scroll to the top of the data
    document.getElementById("lottery-data-top").scrollIntoView({
      behavior: "smooth",
      block: "start",
      inline: "nearest"
    });
  }

  // calculate the ceiling value
  let ceiling = Math.min(floor + userSelectedPageSize, lotteryData.length);

  return (
    <Layout>
      <main className="max-w-7xl mx-auto px-2 py-4 grid gap-8">
        <div className="w-full flex flex-row justify-end gap-4">
          <p className="font-bold">Page Size: </p>
          <select name="page-size" id="page-size" defaultValue="24" onChange={handlePageSizeChange}>
            {
              pageSizes.map((pageSize) => (
                <option key={pageSize} value={pageSize}>{pageSize}</option>
              ))
            }
          </select>
        </div>
        <div id="lottery-data-top" className="lottery-data px-2 py-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* populate the page with winning number cards */}
          {
            lotteryData.slice(floor, ceiling).map((lottery) => (
              <WinningNumbersCard
                key={lottery[":id"]}
                winningNumbers={lottery.winning_numbers}
                drawDate={lottery.draw_date}
                multiplier={lottery.multiplier}
              />
            ))
          }
        </div>
        {/* pagination controls, buttons disable if they would take the floor or ceiling outside of the range */}
        <div className="flex flex-row flex-wrap gap-4 justify-center items-center">
          <p className="w-full text-center">Showing {floor + 1} - {ceiling} of {lotteryData.length}</p>
          <button onClick={() => handlePage(-1)} disabled={floor === 0} className="bg-primary text-surface font-bold px-4 py-2 rounded cursor-pointer transition-transform duration-300 hover:motion-safe:scale-110 disabled:cursor-not-allowed disabled:hover:scale-100">Prev</button>
          <button onClick={() => handlePage(1)} disabled={ceiling === lotteryData.length} className="bg-primary text-surface font-bold px-4 py-2 rounded cursor-pointer transition-transform duration-300 hover:motion-safe:scale-110 disabled:cursor-not-allowed disabled:hover:scale-100">Next</button>
          <button onClick={() => handlePage(0)} className="bg-primary text-surface font-bold px-4 py-2 rounded cursor-pointer transition-transform duration-300 hover:motion-safe:scale-110 disabled:cursor-not-allowed disabled:hover:scale-100">Reset</button>
        </div>
      </main>
    </Layout>
  )
}

export default App
