'use client';

import {createProduct, updateProduct} from '@/app/actions/product';
import {categories} from '@/components/app-sidebar';
import {uploadProductImage} from '@/lib/supabase/storage';
import {UploadCloud, X} from 'lucide-react';
import {useState} from 'react';
import {toast} from 'sonner';

type EditableProduct = {
  id: string;
  name: string;
  description?: string | null;
  image_url?: string | null;
  price: number;
  category: string;
  tags?: string[] | null;
};

interface ProductFormProps {
  productToEdit?: EditableProduct | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function AddProductForm({ productToEdit, onSuccess, onCancel }: ProductFormProps) {
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const isEditing = !!productToEdit;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const price = Number(formData.get('price'));

    if (!Number.isFinite(price) || price < 0) {
      toast.error('Enter a valid, non-negative price.');
      return;
    }
    if (file && (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024)) {
      toast.error('Choose an image smaller than 5 MB.');
      return;
    }

    setLoading(true);
    try {
      const image_url = file
        ? await uploadProductImage(file)
        : productToEdit?.image_url || '';

      const productPayload = {
        name: String(formData.get('name') || '').trim(),
        description: String(formData.get('description') || '').trim(),
        image_url,
        price,
        category: String(formData.get('category') || ''),
        tags: String(formData.get('tags') || '').split(',').map(tag => tag.trim()).filter(Boolean),
      };

      if (productToEdit) {
        await updateProduct(productToEdit.id, productPayload);
        toast.success('Product updated successfully.');
      } else {
        await createProduct(productPayload);
        toast.success('Product created successfully.');
        form.reset();
        setFile(null);
      }
      onSuccess?.();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save this product.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-sm text-gray-800">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-[#974400]">
          {isEditing ? `Edit: ${productToEdit?.name}` : 'Add New Product'}
        </h2>
        {onCancel && (
          <button type="button" onClick={onCancel} className="text-stone-400 hover:text-stone-600 p-1" aria-label="Close product form">
            <X className="size-5" />
          </button>
        )}
      </div>
      <div>
        <label className="block font-medium" htmlFor="product-name">Product Name</label>
        <input id="product-name" name="name" defaultValue={productToEdit?.name || ''} required maxLength={120} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block font-medium" htmlFor="product-description">Description</label>
        <textarea id="product-description" name="description" defaultValue={productToEdit?.description || ''} maxLength={2000} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block font-medium" htmlFor="product-price">Price (₦)</label>
        <input id="product-price" name="price" type="number" min="0" step="0.01" required className="w-full border p-2 rounded" defaultValue={productToEdit?.price ?? ''} />
      </div>
      <div>
        <label className="block font-medium mb-1" htmlFor="product-category">Category</label>
        <select id="product-category" name="category" required defaultValue={productToEdit?.category || ''} className="w-full border border-stone-300 p-2 rounded-lg bg-white">
          <option value="" disabled>Select a category</option>
          {categories.map(category => <option key={category.title} value={category.title}>{category.title}</option>)}
        </select>
      </div>
      <div>
        <label className="block font-medium" htmlFor="product-tags">Tags (comma-separated)</label>
        <input id="product-tags" name="tags" placeholder="fresh, bakery, sale" className="w-full border p-2 rounded" defaultValue={productToEdit?.tags?.join(', ') || ''} />
      </div>
      <div>
        <label className="block font-semibold mb-1" htmlFor="product-image">
          {isEditing ? 'Replace Product Image (Optional)' : 'Product Image File'}
        </label>
        <div className="border-2 border-dashed border-stone-200 rounded-lg p-4 text-center cursor-pointer hover:bg-orange-50/20 transition relative">
          <input id="product-image" type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={e => setFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
          <UploadCloud className="mx-auto size-6 text-stone-400 mb-1" />
          <span className="text-xs text-stone-500 block">
            {file ? file.name : isEditing ? 'Leave empty to keep current photo' : 'Click to choose an image file (max 5 MB)'}
          </span>
        </div>
      </div>
      <button type="submit" disabled={loading} className="w-full bg-[#974400] text-white p-2 my-4 rounded font-bold disabled:bg-stone-300">
        {loading ? 'Processing...' : isEditing ? 'Update Product' : 'Save Product'}
      </button>
    </form>
  );
}
