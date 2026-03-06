import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function Cart() {
    const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-12 h-12 text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
                <p className="text-gray-500 max-w-sm text-center">
                    Looks like you haven't added anything to your cart yet.
                </p>
                <button
                    onClick={() => navigate('/products')}
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Start Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Shopping Cart</h1>
                <span className="text-gray-500 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                    {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                </span>
            </div>

            <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                <div className="lg:col-span-8">
                    <ul className="border-t border-b border-gray-200 divide-y divide-gray-200 bg-white shadow-sm rounded-2xl overflow-hidden">
                        {cartItems.map((item) => (
                            <li key={item.id} className="flex py-6 sm:py-8 px-4 sm:px-6 hover:bg-gray-50 transition-colors">
                                <div className="shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl object-center object-cover border border-gray-100 shadow-sm"
                                    />
                                </div>

                                <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                                        <div>
                                            <div className="flex justify-between">
                                                <h3 className="text-sm sm:text-lg font-bold">
                                                    <Link to={`/products/${item.id}`} className="font-medium text-gray-900 hover:text-indigo-600 transition-colors">
                                                        {item.name}
                                                    </Link>
                                                </h3>
                                            </div>
                                            <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                                            <p className="mt-1 text-sm sm:text-base font-bold text-gray-900">${item.price.toFixed(2)}</p>
                                        </div>

                                        <div className="mt-4 sm:mt-0 sm:pr-9 flex items-center justify-between sm:justify-end">
                                            <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-2 text-gray-500 hover:text-indigo-600 transition-colors"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="px-4 py-2 text-sm font-medium text-gray-900 border-x border-gray-200 min-w-[3rem] text-center">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-2 text-gray-500 hover:text-indigo-600 transition-colors"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>

                                            <div className="absolute top-0 right-0 sm:top-auto sm:right-0">
                                                <button
                                                    type="button"
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="-m-2 p-2 inline-flex text-gray-400 hover:text-red-500 transition-colors"
                                                    title="Remove item"
                                                >
                                                    <span className="sr-only">Remove</span>
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                                        <p className="text-sm font-medium text-gray-900">
                                            Subtotal: <span className="font-bold text-indigo-600">${(item.price * item.quantity).toFixed(2)}</span>
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-6 flex justify-between items-center px-2">
                        <button
                            onClick={() => navigate('/products')}
                            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 mr-1" />
                            Continue Shopping
                        </button>
                        <button
                            onClick={clearCart}
                            className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center rounded-lg px-3 py-2 hover:bg-red-50 transition-colors"
                        >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Clear Cart
                        </button>
                    </div>
                </div>

                {/* Order summary */}
                <div className="mt-10 lg:mt-0 lg:col-span-4 bg-gray-50/50 rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm lg:sticky lg:top-24">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Order summary</h2>

                    <dl className="space-y-4">
                        <div className="flex items-center justify-between">
                            <dt className="text-sm text-gray-600">Subtotal</dt>
                            <dd className="text-sm font-medium text-gray-900">${getCartTotal().toFixed(2)}</dd>
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <dt className="flex items-center text-sm text-gray-600">
                                <span>Shipping estimate</span>
                            </dt>
                            <dd className="text-sm font-medium text-gray-900">$5.00</dd>
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <dt className="flex text-sm text-gray-600">
                                <span>Tax estimate</span>
                            </dt>
                            <dd className="text-sm font-medium text-gray-900">${(getCartTotal() * 0.08).toFixed(2)}</dd>
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <dt className="text-base font-bold text-gray-900">Order total</dt>
                            <dd className="text-xl font-bold text-indigo-600">${(getCartTotal() + 5 + (getCartTotal() * 0.08)).toFixed(2)}</dd>
                        </div>
                    </dl>

                    <div className="mt-8">
                        <button
                            type="button"
                            className="w-full bg-indigo-600 border border-transparent rounded-xl shadow-sm py-4 px-4 text-base font-bold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all hover:shadow-lg hover:-translate-y-0.5"
                        >
                            Checkout
                        </button>
                    </div>

                    <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                        <p>
                            or{' '}
                            <Link to="/products" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
                                Continue Shopping<span aria-hidden="true"> &rarr;</span>
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
