import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react';

export default function Products() {
    const { addToCart } = useCart();
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 10;

    const totalPages = Math.ceil(products.length / productsPerPage);

    const displayProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * productsPerPage;
        return products.slice(startIndex, startIndex + productsPerPage);
    }, [currentPage]);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Our Products</h1>
                <p className="text-gray-500 max-w-2xl">
                    Browse our collection wrapped with the finest premium items just for you.
                    Showing {((currentPage - 1) * productsPerPage) + 1} - {Math.min(currentPage * productsPerPage, products.length)} of {products.length} results.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                {displayProducts.map((product) => (
                    <Link
                        key={product.id}
                        to={`/products/${product.id}`}
                        className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col"
                    >
                        <div className="w-full aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden xl:aspect-w-7 xl:aspect-h-8 relative h-64">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-center object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm flex items-center">
                                <Star className="w-3 h-3 text-yellow-400 mr-1 fill-current" />
                                {product.rating}
                            </div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                            <div className="flex justify-between items-start">
                                <h3 className="text-sm font-semibold text-gray-900 truncate pr-2">
                                    {product.name}
                                </h3>
                            </div>
                            <p className="mt-1 text-xs text-gray-500 mb-4">{product.category}</p>

                            <div className="mt-auto flex items-center justify-between">
                                <p className="text-lg font-bold text-indigo-600">${product.price.toFixed(2)}</p>
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        addToCart(product);
                                    }}
                                    className="bg-indigo-50 text-indigo-700 p-2 rounded-full hover:bg-indigo-600 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    title="Add to cart"
                                >
                                    <ShoppingCart className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center space-x-2 pt-8 pb-12 border-t border-gray-200">
                    <button
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i + 1}
                            onClick={() => goToPage(i + 1)}
                            className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${currentPage === i + 1
                                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                                : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            )}
        </div>
    );
}
