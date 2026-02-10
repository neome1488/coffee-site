const menuItems = [
    { id: 1, name: 'Эспрессо', price: 150, description: 'Классический крепкий кофе' },
    { id: 2, name: 'Капучино', price: 180, description: 'Кофе с молочной пенкой' },
    { id: 3, name: 'Латте', price: 200, description: 'Нежный кофе с молоком' },
    { id: 4, name: 'Американо', price: 160, description: 'Черный кофе на любой вкус' },
    { id: 5, name: 'Чай черный', price: 100, description: 'Ароматный чай' },
    { id: 6, name: 'Круассан', price: 120, description: 'Свежий круассан с шоколадом' },
    { id: 7, name: 'Чизкейк', price: 200, description: 'Нежный чизкейк с ягодами' },
    { id: 8, name: 'Печенье', price: 80, description: 'Домашнее овсяное печенье' },
]

export default function MenuPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-amber-900 mb-6 text-center">Наше меню</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map(item => (
                    <div key={item.id} className="bg-white border border-amber-200 rounded-lg p-4 shadow hover:shadow-lg transition">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold text-amber-900">{item.name}</h3>
                            <span className="bg-amber-100 text-amber-800 font-bold py-1 px-3 rounded">{item.price} ₽</span>
                        </div>
                        <p className="text-gray-600 mb-4">{item.description}
                        </p>
                        <button className="w-full bg-amber-600 text-white py-2 rounded hover:bg-amber-700 transition">
                            Подробнее
                        </button>
                    </div>
                ))}
            </div>
            <div className="mt-8 text-center">
                <p className="text-gray-700 mb-4">Хотите узнать больше о наших блюдах?</p>
                <a href="/about" className="inline-block bg-amber-800 text-white py-2 px-6 rounded hover:bg-amber-900 transition">
                    Читать о нас
                </a>
            </div>
        </div>
    )
}