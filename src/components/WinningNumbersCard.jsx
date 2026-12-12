export const WinningNumbersCard = ({winningNumbers, drawDate}) => {

    const numbers = winningNumbers.split(" ");
    const date = new Date(drawDate);
    const formattedDate = new Intl.DateTimeFormat(
        "en-US",
        {
            year: "numeric",
            month: "long",
            day: "numeric",
        }
    ).format(date);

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
                {formattedDate}
            </div>
        </div>
    )
}