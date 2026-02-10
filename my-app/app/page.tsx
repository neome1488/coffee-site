export default function Home() {
    return (
        <div>
            <div className="text-center py-8">
                <h1 className="text-4xl font-bold text-amber-900 mb-4">Добро пожаловать в Уютную Кофейню!</h1>
                <p className="text-lg text-gray-700 mb-6">Здесь готовят самый вкусный кофе в городе ☕</p>
                <a href="/menu" className="inline-block bg-amber-600 text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-amber-700 transition">
                    Посмотреть меню
                </a>
            </div>
            <div className="mt-12">
                <img src="/coffee-shop.jpg" alt="Интерьер кофейни" className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"/>
                <p className="text-center mt-4 text-gray-600">Наша уютная кофейня в центре города</p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-amber-50 p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Свежие зерна</h3>
                    <p>Используем только свежеобжаренные зерна арабики</p>
                </div>
                <div className="bg-amber-50 p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Уютная атмосфера</h3>
                    <p>Комфортное место для работы и встреч с друзьями</p>
                </div>
                <div className="bg-amber-50 p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Вкусная выпечка</h3>
                    <p>Домашняя выпечка каждый день</p>
                </div>
            </div>
        </div>
    )
}