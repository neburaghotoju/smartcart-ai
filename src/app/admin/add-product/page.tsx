'use client';

import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function AddProductPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Electronics',
        image: '',
        description: '',
        stock: '100'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const price = parseFloat(formData.price);
            const stock = parseInt(formData.stock);

            if (isNaN(price) || price < 0) {
                alert('Please enter a valid price.');
                setLoading(false);
                return;
            }

            if (isNaN(stock) || stock < 0) {
                alert('Please enter a valid stock amount.');
                setLoading(false);
                return;
            }

            const { error } = await supabase
                .from('products')
                .insert([{
                    name: formData.name,
                    price: price,
                    category: formData.category,
                    image: formData.image,
                    description: formData.description,
                    stock: stock
                }]);

            if (error) throw error;

            alert('Product added successfully!');
            router.push('/admin/products');
        } catch (err: any) {
            console.error('Error adding product:', err);
            alert('Failed to add product: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-display-lg text-display-lg text-on-background">Add New Product</h2>
                    <p className="text-body-md text-on-surface-variant">Expand your store catalog with a new item.</p>
                </div>
            </div>

            <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1)] max-w-2xl border border-outline-variant/30">
                <h3 className="font-title-sm text-title-sm mb-stack-md flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-primary">add_circle</span>
                    Product Details
                </h3>
                <form onSubmit={handleSubmit} className="space-y-stack-md">
                    <div className="grid grid-cols-2 gap-stack-md">
                        <div className="col-span-2">
                            <label className="block text-label-md font-bold text-on-surface-variant mb-2">PRODUCT NAME</label>
                            <input 
                                required
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary transition-all text-on-surface outline-none" 
                                placeholder="e.g. Nexus Pro Wireless Headphones" 
                                type="text"
                            />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-label-md font-bold text-on-surface-variant mb-2">CATEGORY</label>
                            <select 
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-body-md focus:ring-2 focus:ring-primary transition-all text-on-surface outline-none"
                            >
                                <option>Electronics</option>
                                <option>Fashion</option>
                                <option>Home & Kitchen</option>
                                <option>Accessories</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="col-span-1">
                            <label className="block text-label-md font-bold text-on-surface-variant mb-2">PRICE (₦)</label>
                            <input 
                                required
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-body-md focus:ring-2 focus:ring-primary transition-all text-on-surface outline-none" 
                                placeholder="0.00" 
                                type="number"
                                step="0.01"
                            />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-label-md font-bold text-on-surface-variant mb-2">IMAGE URL</label>
                            <input 
                                required
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-body-md focus:ring-2 focus:ring-primary transition-all text-on-surface outline-none" 
                                placeholder="https://example.com/image.jpg" 
                                type="url"
                            />
                        </div>
                        <div className="col-span-1">
                            <label className="block text-label-md font-bold text-on-surface-variant mb-2">INITIAL STOCK</label>
                            <input 
                                required
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-body-md focus:ring-2 focus:ring-primary transition-all text-on-surface outline-none" 
                                placeholder="100" 
                                type="number"
                            />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-label-md font-bold text-on-surface-variant mb-2">DESCRIPTION</label>
                            <textarea 
                                required
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                className="w-full bg-background border border-outline-variant rounded-lg p-3 text-body-md focus:ring-2 focus:ring-primary transition-all text-on-surface outline-none" 
                                placeholder="Tell us more about the product..."
                            />
                        </div>
                    </div>
                    <button 
                        disabled={loading}
                        className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold text-body-md shadow-md hover:opacity-90 transition-all mt-4 disabled:opacity-50" 
                        type="submit"
                    >
                        {loading ? 'Adding Product...' : 'Save Product'}
                    </button>
                </form>
            </div>
        </div>
    );
}
