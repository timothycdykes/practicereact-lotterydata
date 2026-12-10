export const WinningNumbersCard = ({winningNumbers, drawDate}) => {

    const numbers = winningNumbers.split(" ");

    return (
        <div className="winning-numbers-card">
            <div className="winning-numbers">
                <div className="number">{numbers[0]}</div>
                <div className="number">{numbers[1]}</div>
                <div className="number">{numbers[2]}</div>
                <div className="number">{numbers[3]}</div>
                <div className="number">{numbers[4]}</div>
                <div className="number">{numbers[5]}</div>
            </div>
            <div className="winning-date">
                {drawDate}
            </div>
        </div>
    )
}