export default function LocationPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-amber-900 mb-6 text-center">Где нас найти</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <div className="bg-amber-50 p-6 rounded-lg mb-6">
                        <h2 className="text-2xl font-bold text-amber-900 mb-4">Адрес</h2>
                        <p className="text-gray-700 text-lg">Севастопольский проспект, 5А</p>
                        <p className="text-gray-700 mb-2">Москва, Россия</p>
                        <h3 className="text-xl font-bold text-amber-900 mt-6 mb-2">Часы работы</h3>
                        <p className="text-gray-700">Пн-Пт: 9:00 - 22:00</p>
                        <p className="text-gray-700">Сб-Вс: 9:00 - 20:00</p>
                        <h3 className="text-xl font-bold text-amber-900 mt-6 mb-2">Контакты</h3>
                        <p className="text-gray-700">Телефон: +7 (999) 123-45-67</p>
                        <p className="text-gray-700">Email: info@coffee-shop.ru</p>
                    </div>
                    <div className="bg-amber-100 p-4 rounded-lg">
                        <h3 className="text-xl font-bold text-amber-900 mb-2">Как добраться</h3>
                        <p className="text-gray-700">Мы находимся в центре города.
                            Ближайшая станция метро — «Крымская» (5 минут пешком).
                        </p>
                    </div>
                </div>
                <div className="bg-gray-200 h-96 rounded-lg overflow-hidden"><img src="/map.jpg" alt="Карта расположения кофейни" className="w-full h-full object-cover"/>
                </div>
            </div>
        </div>
    )
}