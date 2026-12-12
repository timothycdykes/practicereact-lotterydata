export const WinningNumbersCard = ({winningNumbers, drawDate, index}) => {

    const numbers = winningNumbers.split(" ");

    return (
        <div className="winning-numbers-card grid gap-2 p-2 border border-surface rounded-lg">
            <div className="winning-numbers grid grid-cols-6 gap-4">
                <div className="number bg-surface aspect-square flex items-center justify-center rounded-full font-bold transition-transform duration-300 hover:motion-safe:scale-110">{numbers[0]}</div>
                <div className="number bg-surface aspect-square flex items-center justify-center rounded-full font-bold transition-transform duration-300 hover:motion-safe:scale-110">{numbers[1]}</div>
                <div className="number bg-surface aspect-square flex items-center justify-center rounded-full font-bold transition-transform duration-300 hover:motion-safe:scale-110">{numbers[2]}</div>
                <div className="number bg-surface aspect-square flex items-center justify-center rounded-full font-bold transition-transform duration-300 hover:motion-safe:scale-110">{numbers[3]}</div>
                <div className="number bg-surface aspect-square flex items-center justify-center rounded-full font-bold transition-transform duration-300 hover:motion-safe:scale-110">{numbers[4]}</div>
                <div className="number bg-surface aspect-square flex items-center justify-center rounded-full font-bold transition-transform duration-300 hover:motion-safe:scale-110">{numbers[5]}</div>
            </div>
            <div className="winning-date text-xs text-center">
                {drawDate}
            </div>
        </div>
    )
}