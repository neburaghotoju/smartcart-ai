'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ProductImage from '@/components/product/ProductImage';
import Link from 'next/link';

interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    stock: number;
    image: string;
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    async function fetchProducts() {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setProducts(data || []);
        } catch (err: any) {
            console.error('Error fetching products:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id: string) {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setProducts(products.filter(p => p.id !== id));
        } catch (err: any) {
            console.error('Error deleting product:', err);
            alert('Failed to delete product: ' + err.message);
        }
    }

    return (
        <div className="max-w-[1440px] mx-auto">
            {/* Page Header */}
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-headline-md text-headline-md text-on-surface mb-1">Product Catalog</h2>
                    <p className="text-body-md text-on-surface-variant">Manage your inventory, pricing, and product visibility.</p>
                </div>
                <Link 
                    href="/admin/add-product"
                    className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
                >
                    <span className="material-symbols-outlined">add</span>
                    Add Product
                </Link>
            </div>

            {/* Dashboard Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-lg mb-8">
                <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm flex flex-col gap-2">
                    <span className="text-label-md uppercase text-on-surface-variant tracking-wider">Total Products</span>
                    <span className="text-headline-md font-bold text-on-surface">{products.length}</span>
                    <span className="text-body-sm text-primary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">trending_up</span> 
                        Store catalog size
                    </span>
                </div>
                {/* Other stats can be added here */}
            </div>

            {/* Product Table */}
            <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface-container-low border-b border-outline-variant">
                            <th className="px-6 py-4 text-label-md uppercase tracking-wider text-on-surface-variant font-bold">Product Details</th>
                            <th className="px-6 py-4 text-label-md uppercase tracking-wider text-on-surface-variant font-bold">Price (₦)</th>
                            <th className="px-6 py-4 text-label-md uppercase tracking-wider text-on-surface-variant font-bold">Category</th>
                            <th className="px-6 py-4 text-label-md uppercase tracking-wider text-on-surface-variant font-bold">Stock Status</th>
                            <th className="px-6 py-4 text-label-md uppercase tracking-wider text-on-surface-variant font-bold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant">
                        {loading ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-20 text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                                        <p className="text-on-surface-variant font-medium">Fetching product catalog...</p>
                                    </div>
                                </td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-20 text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <span className="material-symbols-outlined text-error text-4xl">error</span>
                                        <p className="text-error font-medium">Error: {error}</p>
                                        <button 
                                            onClick={fetchProducts}
                                            className="mt-2 text-primary font-bold hover:underline"
                                        >
                                            Try Again
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ) : products.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-20 text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <span className="material-symbols-outlined text-outline text-5xl">inventory</span>
                                        <h3 className="text-lg font-bold text-on-surface">No products found</h3>
                                        <p className="text-on-surface-variant max-w-xs mx-auto">Your catalog is currently empty. Start by adding your first product.</p>
                                        <Link 
                                            href="/admin/add-product"
                                            className="mt-4 bg-primary text-on-primary px-6 py-2 rounded-lg font-bold hover:opacity-90"
                                        >
                                            Add First Product
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ) : products.map((product) => (
                            <tr key={product.id} className="hover:bg-surface-container-lowest transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-lg bg-surface-container overflow-hidden border border-outline-variant">
                                            <ProductImage 
                                                className="w-full h-full object-cover" 
                                                src={product.image} 
                                                alt={product.name}
                                            />
                                        </div>
                                        <div>
                                            <p className="text-body-md font-semibold text-on-surface">{product.name}</p>
                                            <p className="text-body-sm text-on-surface-variant">ID: {product.id.substring(0, 8)}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono-data text-on-surface">₦{product.price.toLocaleString()}</td>
                                <td className="px-6 py-4 text-body-sm">{product.category}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                        product.stock > 10 ? 'bg-green-100 text-green-800' : 
                                        product.stock > 0 ? 'bg-orange-100 text-orange-800' : 
                                        'bg-red-100 text-red-800'
                                    }`}>
                                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                            product.stock > 10 ? 'bg-green-500' : 
                                            product.stock > 0 ? 'bg-orange-500' : 
                                            'bg-red-500'
                                        }`}></span>
                                        {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 hover:bg-surface-container rounded-lg text-primary transition-colors">
                                            <span className="material-symbols-outlined">edit</span>
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(product.id)}
                                            className="p-2 hover:bg-error-container/20 rounded-lg text-error transition-colors"
                                        >
                                            <span className="material-symbols-outlined">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
