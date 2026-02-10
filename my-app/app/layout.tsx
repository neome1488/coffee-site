import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
const inter = Inter({ subsets: ['latin'] })
export const metadata: Metadata = {
    title: 'Кофейня',
    description: 'Лучший кофе в городе',
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="ru">
        <body className={inter.className}>
        <header className="bg-amber-900 text-white p-4">
            <div className="container mx-auto">
                <h1 className="text-2xl font-bold">☕ Уютная Кофейня</h1>
                <nav className="mt-2">
                    <ul className="flex space-x-4">
                        <li><a href="/" className="hover:text-amber-200">Главная</a></li>
                        <li><a href="/menu" className="hover:text-amber-200">Меню</a></li>
                        <li><a href="/about" className="hover:text-amber-200">О нас</a></li>
                        <li><a href="/location" className="hover:text-amber-200">Где нас найти</a></li>
                    </ul>
                </nav>
            </div>
        </header>
        <main className="container mx-auto p-4">
            {children}
        </main>
        <footer className="bg-amber-900 text-white p-4 mt-8">
            <div className="container mx-auto text-center">
                <p>© 2026 Уютная Кофейня. Все права защищены.</p>
                <p className="mt-2 text-sm">Мы открыты с 8:00 до 22:00</p>
            </div>
        </footer>
        </body>
        </html>
    )
}