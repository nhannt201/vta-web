'use client';
import React, { useState } from 'react';
import useAdminStore from '@/store/useAdminStore';
import Image from 'next/image';
import { AdminLoginFormData } from '@/types/admin';

const LoginTemplate: React.FC = () => {
    const [formData, setFormData] = useState<AdminLoginFormData>({
        username: '',
        password: '',
        remember: false,
    });
    const [error, setError] = useState<string | null>(null);
    const login = useAdminStore((state) => state.login);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const success = login(formData.username, formData.password);
        if (!success) {
            setError('Tên đăng nhập hoặc mật khẩu không đúng');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md">
                <div className="text-center">
                    <div className="flex justify-center">
                        <Image
                            src="/images/vietnam-tickets-logo.png"
                            alt="Vietnam Tickets Logo"
                            width={150}
                            height={60}
                            priority
                        />
                    </div>
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                        Đăng nhập vào trang quản trị
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Sử dụng tài khoản admin của bạn
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="p-3 bg-red-50 text-red-500 rounded-md text-sm">
                            {error}
                        </div>
                    )}

                    <div className="rounded-md -space-y-px">
                        <div>
                            <label htmlFor="username" className="sr-only">
                                Tên đăng nhập
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder="Tên đăng nhập"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">
                                Mật khẩu
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder="Mật khẩu"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                checked={formData.remember}
                                onChange={handleChange}
                            />
                            <label htmlFor="remember" className="ml-2 block text-sm text-gray-900">
                                Ghi nhớ đăng nhập
                            </label>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Đăng nhập
                        </button>
                    </div>

                    <div className="text-sm text-center">
                        <p className="text-gray-500">
                            Đăng nhập với: <strong>admin / admin</strong>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginTemplate;
