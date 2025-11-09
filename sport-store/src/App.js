// App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Данные для слайдера
  const slides = [
    {
      id: 1,
      image: "https://idealturnik.ru/wa-data/public/shop/products/10/webp/data/public/shop/img/66666.webp",
      title: "Спортивное оборудование"
    },
    {
      id: 2,
      image: "https://www.cnet.com/a/img/resize/cb705ee7aff76d959c1ec38ef7540be27bfc99e0/hub/2020/12/23/8a199354-1a93-4d73-acfd-57c06bb77cd4/gettyimages-1222336708.jpg?auto=webp&fit=crop&height=630&width=1200",
      title: "Фитнес аксессуары"
    },
    {
      id: 3,
      image: "https://img.joomcdn.net/1ba2d8c67fecc7eae3e6a44561dab87436167c1c_original.jpeg",
      title: "Одежда для спорта"
    }
  ];

  // Загрузка товаров из API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://661c5c1fe7b95ad7fa6ac0f8.mockapi.io/api/v1/products');
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Ошибка загрузки товаров:', error);
        // Заглушка на случай ошибки API
        setProducts([
          {
            id: 1,
            title: "Беговая дорожка ProForm",
            image: "https://avelonsport.ru/upload/iblock/c08/c0837607ef2b6f591f0c466b74ab102d.jpeg",
            description: "Профессиональная беговая дорожка с множеством функций",
            price: 45999
          },
          {
            id: 2,
            title: "Гантели наборные",
            image: "https://a.allegroimg.com/original/113afd/f29e9d464f76916f77e98dfa7926/ZESTAW-REGULOWANYCH-HANTLI-SZTANGA-GRYFY-HANTLE-BITUMICZNE-20-kg",
            description: "Набор гантелей от 2 до 20 кг",
            price: 12999
          },
          {
            id: 3,
            title: "Йога-мат Premium",
            image: "https://m.media-amazon.com/images/I/61gw%20apFZ%20L._AC_UF1000,1000_QL80_.jpg",
            description: "Профессиональный коврик для йоги с антискользящим покрытием",
            price: 2999
          },
          {
            id: 4,
            title: "Велотренажер магнитный",
            image: "https://sports-expert.ru/image/cache/data/spexru/vsport/2469355134bd55ae010fe95bea675ced-1000x600.jpg",
            description: "Магнитный велотренажер с регулировкой нагрузки",
            price: 21999
          },
          {
            id: 5,
            title: "Всё для футбола",
            image: "https://a.d-cd.net/aYrHDTKU2BAa0-3VDIuyfPLNFLQ-960.jpg",
            description: "Ваши ожидания - это Ваши проблемы!",
            price: 32999
          },
          {
            id: 6,
            title: "Всё для хоккея",
            image: "https://cdn-m.sport24.ru/m/f758/c399/6419/4874/b233/abb2/45bf/1631/1600_10000_max.webp",
            description: "Играть до последнего зуба",
            price: 899
          }
        ]);
      }
    };

    fetchProducts();
  }, []);

  // Автопереключение слайдов
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1 className="logo">SportStore</h1>
          <nav className="nav">
            <a href="#products">Товары</a>
            <a href="#about">О нас</a>
            <a href="#contacts">Контакты</a>
          </nav>
        </div>
      </header>

      {/* Слайдер */}
      <section className="slider">
        <div className="slides" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {slides.map((slide, index) => (
            <div key={slide.id} className="slide">
              <img src={slide.image} alt={slide.title} />
              <div className="slide-content">
                <h2>{slide.title}</h2>
                <p>Лучшие спортивные товары для ваших тренировок</p>
              </div>
            </div>
          ))}
        </div>
        <div className="slider-controls">
          {slides.map((_, index) => (
            <button
              key={index}
              className={index === currentSlide ? "active" : ""}
              onClick={() => setCurrentSlide(index)}
            ></button>
          ))}
        </div>
      </section>

      {/* Товары */}
      <section id="products" className="products">
        <div className="container">
          <h2 className="section-title">Наши товары</h2>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">{product.price.toLocaleString()} руб.</div>
                  <button className="add-to-cart">В корзину</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>SportStore</h3>
              <p>Лучшие спортивные товары для профессионалов и любителей</p>
            </div>
            <div className="footer-section">
              <h4>Контакты</h4>
              <p>Телефон: +7 (916) 123-__-__</p>
              <p>Email: info@sportstore.ru</p>
            </div>
            <div className="footer-section">
              <h4>Адрес</h4>
              <p>г. Москва, ул. Спортивная, д. 1</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 SportStore. Не судите строго.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
