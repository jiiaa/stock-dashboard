export default function Footer() {
    return (
        <footer className="border-t border-white/10">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-10">
                <p>© {new Date().getFullYear()} RIDE THE STOCK. All rights reserved.</p>
                <p>Market data for personal portfolio tracking.</p>
            </div>
        </footer>
    )
}