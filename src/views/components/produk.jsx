import { useEffect, useState } from 'react'
import '../../css/produk.css'

const categories = [
    { id: 'all', label: 'All' },
    { id: 'rooms', label: 'Rooms & Suites' },
    { id: 'dining', label: 'Dining' },
    { id: 'wellness', label: 'Wellness' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'offers', label: 'Offers' }
]

const API_URL = 'http://localhost:3000'

export default function ProductCatalog() {
    const [activeCategory, setActiveCategory] = useState('all')
    const [products, setProducts] = useState([])

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/api/produk`
                )

                const data = await response.json()

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message ||
                        'Gagal mengambil data produk'
                    )
                }

                setProducts(data.data || [])
            } catch (error) {
                console.error(
                    'Gagal mengambil data produk:',
                    error
                )
            }
        }

        loadProducts()
    }, [])

    const filteredProducts =
        activeCategory === 'all'
            ? products
            : products.filter(
                  (product) =>
                      product.kategori_slug === activeCategory
              )

    return (
        <section className="product-catalog">
            <div className="product-catalog-container">
                <div className="product-catalog-header">
                    <div className="product-catalog-heading">
                        <span className="product-catalog-eyebrow">
                            CURATED FOR YOUR STAY
                        </span>

                        <h2 className="product-catalog-title">
                            Discover your
                            <br />
                            <em>Aurelia experience.</em>
                        </h2>

                        <p className="product-catalog-description">
                            From beautifully appointed rooms to memorable
                            dining and wellness experiences, discover
                            everything Aurelia has to offer.
                        </p>
                    </div>

                    <div className="product-catalog-tabs" id='produk'>
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                className={`product-catalog-tab ${
                                    activeCategory === category.id
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() =>
                                    setActiveCategory(category.id)
                                }
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="product-catalog-grid">
                    {filteredProducts.map((product) => (
                        <article
                            key={product.id}
                            className="product-card"
                        >
                            <a
                                href={`#${product.slug}`}
                                className="product-card-image"
                            >
                                <img
                                    src={`${API_URL}${product.gambar}`}
                                    alt={product.judul}
                                />

                                <div className="product-card-overlay"></div>

                                <span className="product-card-category">
                                    {product.kategori}
                                </span>

                                <span className="product-card-action">
                                    <span>
                                        {product.label_aksi}
                                    </span>

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M5 12H19"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M13 6L19 12L13 18"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </span>
                            </a>

                            <div className="product-card-content">
                                <div className="product-card-heading">
                                    <h3>{product.judul}</h3>

                                    <span className="product-card-price">
                                        {product.label_aksi}
                                    </span>
                                </div>

                                <p className="product-card-description">
                                    {product.ringkasan}
                                </p>

                                <div className="product-card-meta">
                                    <span>
                                        {[product.meta_1, product.meta_2]
                                            .filter(Boolean)
                                            .join(' · ')}
                                    </span>

                                    <a
                                        href={`#${product.slug}`}
                                        className="product-card-link"
                                    >
                                        View details
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M5 12H19"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                            />
                                            <path
                                                d="M13 6L19 12L13 18"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="product-catalog-footer">
                    <p>
                        Explore every stay, service, and experience available
                        at Aurelia.
                    </p>

                    <a
                        href="#all-products"
                        className="product-catalog-all-link"
                    >
                        View all offerings

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M5 12H19"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                            />
                            <path
                                d="M13 6L19 12L13 18"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    )
}