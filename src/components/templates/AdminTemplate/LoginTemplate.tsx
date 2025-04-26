'use client';
import React, { useState } from 'react';
import useAdminStore from '@/store/useAdminStore';
import { useShallow } from 'zustand/react/shallow';
import Image from 'next/image';
import { AdminLoginFormData } from '@/types/admin';
import Input from '@/components/atoms/Input';
import toast from 'react-hot-toast';

const LoginTemplate: React.FC = () => {
    const [formData, setFormData] = useState<AdminLoginFormData>({
        username: '',
        password: '',
        remember: false,
    }); const [error, setError] = useState<string | null>(null);
    // Sử dụng shallow để chỉ render lại khi các giá trị được chọn thay đổi
    const { login, isLoading } = useAdminStore(
        useShallow((state) => ({
            login: state.login,
            isLoading: state.isLoading
        }))
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));

        // Xóa thông báo lỗi khi người dùng thay đổi đầu vào
        if (error) {
            setError(null);
        }
    }; const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();        // Nếu đang loading thì không xử lý
        if (isLoading) return;

        // Xóa lỗi cũ
        setError(null); try {
            // Gọi hàm login và chờ kết quả
            const success = await login(formData.username, formData.password);

            if (!success) {
                setError('Tên đăng nhập hoặc mật khẩu không đúng');
                toast.error('Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin đăng nhập.');
            } else {
                toast.success('Đăng nhập thành công!');
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
                toast.error(`Lỗi: ${err.message}`);
            } else {
                setError('Đã xảy ra lỗi khi đăng nhập');
                toast.error('Đã xảy ra lỗi khi đăng nhập. Vui lòng thử lại sau.');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-md">
                <div className="text-center">
                    <div className="flex justify-center">
                        <Image
                            src="/favicon.ico"
                            alt="Vietnam Tickets Logo"
                            width={60}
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
                </div>                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded-md">
                            <div className="flex">
                                <div className="ml-3">
                                    <p className="text-sm text-red-700">{error}</p>
                                </div>
                            </div>
                        </div>
                    )}                    <div className="space-y-4">
                        <Input
                            id="username"
                            name="username"
                            type="text"
                            placeholder="Tên đăng nhập"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            label="Tên đăng nhập"
                            autoComplete="username"
                        />

                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Mật khẩu"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            label="Mật khẩu"
                            autoComplete="current-password"
                        />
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
                            disabled={isLoading}
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Đang xử lý...' : 'Đăng nhập'}
                        </button>
                    </div>


                </form>
            </div>
        </div>
    );
};

export default LoginTemplate;
