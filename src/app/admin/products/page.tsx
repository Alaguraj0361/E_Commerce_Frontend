'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Trash2,
  Edit,
  ArrowLeft,
  Search,
  X,
  Loader2,
} from 'lucide-react';
import { api } from '../../../lib/api';
import { Product, Category } from '../../../types';
import { formatCurrency } from '../../../lib/utils';
import { toast } from 'sonner';
import { InnerPageBanner } from '../../../components/layout/InnerPageBanner';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Product form data
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    shortDescription: '',
    category: '',
    price: 0,
    compareAtPrice: 0,
    sku: '',
    stock: 10,
    imageUrl: '',
    featured: false,
    newArrival: false,
    bestSeller: false,
  });

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [prodRes, catRes] = await Promise.all([
        api.get(`/products?limit=100${search ? `&search=${encodeURIComponent(search)}` : ''}`),
        api.get('/categories'),
      ]);

      if (prodRes.data?.success) setProducts(prodRes.data.data || []);
      if (catRes.data?.success) setCategories(catRes.data.data || []);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [search]);

  const handleOpenAddModal = () => {
    setEditingProductId(null);
    setFormData({
      name: '',
      description: '',
      shortDescription: '',
      category: categories[0]?._id || '',
      price: 1499,
      compareAtPrice: 2199,
      sku: `NAL-${Date.now().toString().slice(-4)}`,
      stock: 15,
      imageUrl: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
      featured: true,
      newArrival: true,
      bestSeller: false,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProductId(p._id);
    setFormData({
      name: p.name,
      description: p.description,
      shortDescription: p.shortDescription || '',
      category: p.category && typeof p.category === 'object' ? p.category._id : p.category || '',
      price: p.price,
      compareAtPrice: p.compareAtPrice || 0,
      sku: p.sku,
      stock: p.stock,
      imageUrl: p.images[0]?.url || '',
      featured: p.featured,
      newArrival: p.newArrival,
      bestSeller: p.bestSeller,
    });
    setIsModalOpen(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await api.delete(`/products/${id}`);
      if (res.data?.success) {
        toast.success('Product deleted successfully');
        setProducts(products.filter((p) => p._id !== id));
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to delete product');
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const payload = {
      ...formData,
      price: Number(formData.price),
      compareAtPrice: Number(formData.compareAtPrice),
      stock: Number(formData.stock),
      images: [{ url: formData.imageUrl, isMain: true }],
    };

    try {
      if (editingProductId) {
        const res = await api.put(`/products/${editingProductId}`, payload);
        if (res.data?.success) {
          toast.success('Product updated successfully');
          setIsModalOpen(false);
          fetchData();
        }
      } else {
        const res = await api.post('/products', payload);
        if (res.data?.success) {
          toast.success('Product created successfully');
          setIsModalOpen(false);
          fetchData();
        }
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to save product');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="relative min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        badge="NALMARA FASHION • CATALOG"
        title="Inventory &"
        titleHighlight="Products"
        subtitle={`Managing ${products.length} curated boutique ensembles active in your catalog.`}
        breadcrumb={[
          { label: 'Admin Console', href: '/admin' },
          { label: 'Products' },
        ]}
      >
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FCE8A8] border border-[#E7C065]/75 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </Link>
          <button
            onClick={handleOpenAddModal}
            className="royal-btn-shine inline-flex items-center gap-2 bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] hover:brightness-105 text-[#3D0231] border border-[#FFFDF8] px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>
      </InnerPageBanner>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-6">
        {/* Search Filter */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#9B6D1B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by product name, SKU, or tag..."
            className="w-full bg-white border-[1.5px] border-[#E2BF71] rounded-full py-2.5 pl-10 pr-4 text-xs text-[#2B1726] placeholder:text-[#8A7582] focus:outline-none focus:border-[#720156] shadow-2xs"
          />
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] overflow-hidden shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF3E6] uppercase text-[#720156] font-bold tracking-wider border-b border-[#E2BF71]/60">
                <tr>
                  <th className="py-4 px-6">Product</th>
                  <th className="py-4 px-6">SKU</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6">Stock</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2C6]/65">
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#6F4B62]">
                      Loading inventory list...
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#6F4B62]">
                      No products match your search criteria.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p._id} className="hover:bg-[#FFFDF8] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-12 rounded-xl overflow-hidden bg-[#FAF3E6] border border-[#E2BF71]/60 shrink-0">
                            <Image
                              src={p.images[0]?.url || '/images/nalmara/hero_slide_4_silk_sarees.jpg'}
                              alt={p.name}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <span className="font-serif font-semibold text-[#4A0D3F] line-clamp-1 max-w-xs">
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono text-[#8A6020] font-semibold">{p.sku}</td>
                      <td className="py-4 px-6 text-[#5B4152]">
                        {p.category && typeof p.category === 'object' ? p.category.name : 'Category'}
                      </td>
                      <td className="py-4 px-6 font-bold text-[#4A0D3F]">
                        {formatCurrency(p.price)}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`font-bold px-2.5 py-0.5 rounded-full text-[11px] border ${
                            p.stock <= 5
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-[#FAF3E6] text-[#4A0D3F] border-[#E2BF71]/70'
                          }`}
                        >
                          {p.stock} units
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {p.featured && (
                          <span className="bg-[#FAF3E6] text-[#9B6D1B] border border-[#E2BF71] text-[10px] font-bold px-2 py-0.5 rounded-full mr-1">
                            Featured
                          </span>
                        )}
                        {p.newArrival && (
                          <span className="bg-[#FDF4FA] text-[#720156] border border-[#E2BF71]/80 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            New
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right space-x-1.5">
                        <button
                          onClick={() => handleOpenEditModal(p)}
                          className="p-1.5 rounded-lg hover:bg-[#FAF3E6] text-[#720156] hover:text-[#4A0D3F] transition-colors"
                          aria-label="Edit product"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p._id)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 hover:text-rose-800 transition-colors"
                          aria-label="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Product Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div
            className="fixed inset-0 bg-[#2B0021]/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative bg-[#FFFDF8] max-w-2xl w-full rounded-[28px] shadow-2xl border-[1.5px] border-[#E2BF71] overflow-hidden z-10 max-h-[90vh] flex flex-col">
            <div
              className="flex items-center justify-between px-6 sm:px-8 py-5 text-white border-b border-[#E2BF71]/60"
              style={{
                background: 'linear-gradient(135deg, #3D0231 0%, #580142 52%, #2B0021 100%)',
              }}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FCE8A8]">
                  Boutique Catalog
                </span>
                <h3 className="text-lg font-serif font-bold text-white">
                  {editingProductId ? 'Edit Product Particulars' : 'Add New Boutique Product'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-xl text-[#FCE8A8] hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 sm:p-8 space-y-4 text-xs overflow-y-auto">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Royal Soft Silk Saree"
                  className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    SKU Code
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.compareAtPrice}
                    onChange={(e) => setFormData({ ...formData, compareAtPrice: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Inventory Stock
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value, 10) || 0 })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                  Main Image URL
                </label>
                <input
                  type="text"
                  required
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="/images/nalmara/..."
                  className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] font-mono"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                  Description
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-[#4A0D3F] font-semibold">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded accent-[#720156]"
                  />
                  <span>Featured Collection</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.newArrival}
                    onChange={(e) => setFormData({ ...formData, newArrival: e.target.checked })}
                    className="rounded accent-[#720156]"
                  />
                  <span>New Arrival</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.bestSeller}
                    onChange={(e) => setFormData({ ...formData, bestSeller: e.target.checked })}
                    className="rounded accent-[#720156]"
                  />
                  <span>Best Seller</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-5 border-t border-[#EEDDBB]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#E2BF71] text-[#5B4152] hover:bg-[#FAF3E6] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="royal-btn-shine bg-gradient-to-b from-[#7B0A60] via-[#5B0446] to-[#3A012C] border border-[#E7C065] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-50 flex items-center gap-2 shadow-sm"
                >
                  {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
