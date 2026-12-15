export default function Footer() {

    const date = new Date();

    return (
        <footer className="w-full px-2 py-4 border-t-1">
            <div className="w-full flex flex-col justify-center md:flex-row md:justify-between gap-4">
                <p className="text-center text-xs order-1 md:order-1"><a href="https://catalog.data.gov/dataset/lottery-powerball-winning-numbers-beginning-2010" target="_blank">Data Source</a></p>
                <p className="text-center text-xs order-3 md:order-2">&copy; {date.getFullYear()} - All Rights Reserved</p>
                <p className="text-center text-xs order-2 md:order-3">Build: {date.toLocaleDateString()}</p>
            </div>
        </footer>
    )
}