import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { ArrowLeft, Star, ShoppingCart, Truck, ShieldCheck } from 'lucide-react';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const product = useMemo(() => {
        return products.find(p => p.id === parseInt(id));
    }, [id]);

    if (!product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
                <p className="mt-2 text-gray-500">The product you're looking for doesn't exist.</p>
                <button
                    onClick={() => navigate('/products')}
                    className="mt-6 inline-flex items-center text-indigo-600 hover:text-indigo-500 font-medium"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to products
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                <Link
                    to="/products"
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to products
                </Link>

                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                    {/* Image gallery */}
                    <div className="flex flex-col-reverse">
                        <div className="w-full aspect-w-1 aspect-h-1 rounded-2xl overflow-hidden bg-gray-100 shadow-inner mt-4 lg:mt-0 lg:sticky lg:top-24">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-center object-cover"
                            />
                        </div>
                    </div>

                    {/* Product info */}
                    <div className="mt-10 px-4 sm:px-0 lg:mt-0">
                        <div className="mb-4">
                            <p className="text-sm font-semibold text-indigo-600 tracking-wide uppercase">
                                {product.category}
                            </p>
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            {product.name}
                        </h1>

                        <div className="mt-3 flex items-center space-x-4">
                            <p className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</p>

                            <div className="flex items-center border-l border-gray-200 pl-4">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 flex-shrink-0 ${i < Math.floor(product.rating)
                                                ? 'text-yellow-400 fill-current'
                                                : 'text-gray-300'
                                                }`}
                                            aria-hidden="true"
                                        />
                                    ))}
                                </div>
                                <p className="ml-2 text-sm text-gray-500">
                                    {product.reviews} reviews
                                </p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h3 className="sr-only">Description</h3>
                            <div className="text-base text-gray-700 space-y-6 leading-relaxed">
                                <p>{product.description}</p>
                            </div>
                        </div>

                        <div className="mt-8 border-t border-gray-200 pt-8">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => addToCart(product)}
                                    className="w-full flex items-center justify-center py-4 px-8 rounded-xl border border-transparent shadow-sm text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:shadow-lg transition-all hover:-translate-y-0.5"
                                >
                                    <ShoppingCart className="w-5 h-5 mr-3" />
                                    Add to cart
                                </button>
                                <button
                                    type="button"
                                    className="w-full flex items-center justify-center py-4 px-8 rounded-xl border-2 border-indigo-600 text-base font-bold text-indigo-600 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                >
                                    Buy it now
                                </button>
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
                                <Truck className="text-indigo-500 w-6 h-6 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900">Free shipping</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">On orders over $50</p>
                                </div>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
                                <ShieldCheck className="text-indigo-500 w-6 h-6 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900">2 Year Warranty</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">Full coverage included</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
