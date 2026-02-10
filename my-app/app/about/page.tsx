export default function AboutPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-amber-900 mb-6 text-center">О нашей кофейне</h1>
            <div className="bg-amber-50 p-6 rounded-lg mb-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-4">Наша история</h2>
                <p className="text-gray-700 mb-4">
                    Уютная Кофейня открылась в 2018 году с простой целью — создать место,
                    где каждый может насладиться отличным кофе в комфортной атмосфере.
                    Мы начали с маленького заведения на 10 столиков, а теперь у нас уже три филиала в городе!
                </p>
                <p className="text-gray-700">
                    За эти годы мы научились готовить не просто кофе, а создавать напитки,
                    которые дарят хорошее настроение на весь день.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white border border-amber-200 p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold text-amber-900 mb-4">Наши ценности</h3>
                    <ul className="space-y-2">
                        <li className="flex items-center">
                            <span className="text-amber-600 mr-2">✓</span>
                            <span>Качество — используем только лучшие зерна</span>
                        </li>
                        <li className="flex items-center">
                            <span className="text-amber-600 mr-2">✓</span>
                            <span>Дружелюбный сервис — для нас каждый гость особенный</span>
                        </li>
                        <li className="flex items-center">
                            <span className="text-amber-600 mr-2">✓</span>
                            <span>Уютная атмосфера — место, куда хочется возвращаться</span>
                        </li>
                    </ul>
                </div>
                <div className="bg-white border border-amber-200 p-6 rounded-lg shadow">
                    <h3 className="text-xl font-bold text-amber-900 mb-4">Наш подход к кофе</h3>
                    <p className="text-gray-700">
                        Мы тщательно отбираем поставщиков кофейных зерен и следим за тем,
                        чтобы каждое зерно было правильно обжарено. Наши бариста проходят
                        специальное обучение и знают, как приготовить идеальный кофе.
                    </p>
                </div>
            </div>
            <div className="text-center">
                <a href="/location" className="inline-block bg-amber-600 text-white py-3 px-8 rounded-lg text-lg font-medium hover:bg-amber-700 transition">
                    Найти нас на карте
                </a>
            </div>
        </div>
    )
}