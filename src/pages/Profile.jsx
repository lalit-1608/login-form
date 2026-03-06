import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, Key, Edit2, Check, X } from 'lucide-react';

export default function Profile() {
    const { user, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(user?.name || '');

    if (!user) return null;

    const handleSave = () => {
        if (editName.trim()) {
            updateUser({ name: editName.trim() });
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setEditName(user.name);
        setIsEditing(false);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white shadow overflow-hidden sm:rounded-xl border border-gray-100 relative">
                <div className="px-4 py-8 sm:px-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-16 -mr-16 text-indigo-50 opacity-10 pointer-events-none">
                        <User size={200} />
                    </div>

                    <div className="absolute top-6 right-6 z-20">
                        {!isEditing ? (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="inline-flex items-center px-3 py-1.5 border border-indigo-200 shadow-sm text-sm font-medium rounded-full text-indigo-700 bg-indigo-50 hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                title="Edit Profile"
                            >
                                <Edit2 className="w-4 h-4 mr-1.5" />
                                Edit
                            </button>
                        ) : (
                            <div className="flex space-x-2">
                                <button
                                    onClick={handleSave}
                                    className="inline-flex items-center p-1.5 border border-transparent shadow-sm text-sm font-medium rounded-full text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                                    title="Save Changes"
                                >
                                    <Check className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={handleCancel}
                                    className="inline-flex items-center p-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                                    title="Cancel"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-5 relative z-10">
                        <div className="flex-shrink-0 h-20 w-20 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold border-4 border-indigo-50 shadow-md">
                            {user.name.charAt(0)}
                        </div>
                        <div>
                            {isEditing ? (
                                <div className="mt-1">
                                    <input
                                        type="text"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                                        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-lg border-gray-300 rounded-md px-3 py-1.5 border bg-white text-gray-900 font-bold"
                                        placeholder="Enter full name"
                                        autoFocus
                                    />
                                </div>
                            ) : (
                                <h3 className="text-2xl leading-6 font-bold text-gray-900">{user.name}</h3>
                            )}
                            <p className="mt-1 max-w-2xl text-sm text-gray-500 flex items-center">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-2">
                                    Active User
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-100 px-4 py-5 sm:p-0">
                    <dl className="sm:divide-y sm:divide-gray-100">
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 hover:bg-gray-50 transition-colors">
                            <dt className="text-sm font-medium text-gray-500 flex items-center">
                                <User className="w-4 h-4 mr-2" />
                                Full name
                            </dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-medium">
                                {user.name}
                            </dd>
                        </div>
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 hover:bg-gray-50 transition-colors">
                            <dt className="text-sm font-medium text-gray-500 flex items-center">
                                <Mail className="w-4 h-4 mr-2" />
                                Email address
                            </dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-medium">
                                {user.email}
                            </dd>
                        </div>
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 hover:bg-gray-50 transition-colors">
                            <dt className="text-sm font-medium text-gray-500 flex items-center">
                                <Key className="w-4 h-4 mr-2" />
                                Role
                            </dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 capitalize font-medium">
                                {user.role}
                            </dd>
                        </div>
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6 hover:bg-gray-50 transition-colors">
                            <dt className="text-sm font-medium text-gray-500 flex items-center">
                                <Calendar className="w-4 h-4 mr-2" />
                                Member since
                            </dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 font-medium">
                                {new Date(user.joinDate).toLocaleDateString(undefined, {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    );
}
