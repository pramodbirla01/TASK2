"use client";
import { useState, useEffect } from "react";
import axios from "axios";

interface ServicePriceOption {
  duration: string;
  price: number;
  type: string;
}

interface Service {
  id: number;
  name: string;
  type: string;
  priceOptions: ServicePriceOption[];
}

interface Category {
  id: number;
  name: string;
  Services?: Service[];
}

export default function CategoryManager({ token, onLogout }: { token: string, onLogout: () => void }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [newService, setNewService] = useState({ name: "", type: "Normal", priceOptions: [{ duration: "", price: 0, type: "Hourly" }] });
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [editService, setEditService] = useState<Service | null>(null);
  const [showServices, setShowServices] = useState(false);
  const [error, setError] = useState("");

  const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: { Authorization: `Bearer ${token}` }
  });

  const fetchCategories = async () => {
    const res = await api.get("/categories");
    setCategories(res.data);
  };

  useEffect(() => { fetchCategories(); }, []);

  // Category CRUD
  const handleAddCategory = async () => {
    if (!newCategory) return;
    await api.post("/category", { name: newCategory });
    setNewCategory("");
    fetchCategories();
  };
  const handleUpdateCategory = async (cat: Category) => {
    await api.put(`/category/${cat.id}`, { name: cat.name });
    setEditCategory(null);
    fetchCategories();
  };
  const handleDeleteCategory = async (cat: Category) => {
    await api.delete(`/category/${cat.id}`);
    fetchCategories();
  };

  // Service CRUD
  const handleAddService = async () => {
    if (!selectedCategory) return;
    await api.post(`/category/${selectedCategory.id}/service`, newService);
    setNewService({ name: "", type: "Normal", priceOptions: [{ duration: "", price: 0, type: "Hourly" }] });
    fetchServices(selectedCategory.id);
  };
  const fetchServices = async (categoryId: number) => {
    const res = await api.get(`/category/${categoryId}/services`);
    setSelectedCategory({ ...selectedCategory!, Services: res.data });
    setShowServices(true);
  };
  const handleUpdateService = async (svc: Service) => {
    if (!selectedCategory) return;
    await api.put(`/category/${selectedCategory.id}/service/${svc.id}`, svc);
    setEditService(null);
    fetchServices(selectedCategory.id);
  };
  const handleDeleteService = async (svc: Service) => {
    if (!selectedCategory) return;
    await api.delete(`/category/${selectedCategory.id}/service/${svc.id}`);
    fetchServices(selectedCategory.id);
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <div className="flex justify-end mb-4">
        <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Logout</button>
      </div>
      <h2 className="text-2xl font-bold mb-6 text-blue-700">Categories</h2>
      <div className="flex gap-2 mb-4">
        <input value={newCategory} onChange={e => setNewCategory(e.target.value)} placeholder="Add category" className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
        <button onClick={handleAddCategory} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">Add</button>
        <button onClick={fetchCategories} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded transition">See All</button>
      </div>
      <ul className="space-y-2 mb-6">
        {categories.map(cat => (
          <li key={cat.id} className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded">
            {editCategory?.id === cat.id ? (
              <>
                <input value={editCategory.name} onChange={e => setEditCategory({ ...editCategory, name: e.target.value })} className="flex-1 px-2 py-1 border border-gray-300 rounded" />
                <button onClick={() => handleUpdateCategory(editCategory)} className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded">Save</button>
                <button onClick={() => setEditCategory(null)} className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-2 py-1 rounded">Cancel</button>
              </>
            ) : (
              <>
                <b className="flex-1 text-blue-800">{cat.name}</b>
                <button onClick={() => setEditCategory(cat)} className="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                <button onClick={() => handleDeleteCategory(cat)} className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded">Delete</button>
                <button onClick={() => { setSelectedCategory(cat); fetchServices(cat.id); }} className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded">Services</button>
              </>
            )}
          </li>
        ))}
      </ul>
      {showServices && selectedCategory && (
        <div className="border border-gray-200 rounded p-4 mb-4 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4 text-blue-700">Services in {selectedCategory.name}</h3>
          <div className="flex gap-2 mb-2">
            <input value={newService.name} onChange={e => setNewService({ ...newService, name: e.target.value })} placeholder="Service name" className="flex-1 px-2 py-1 border border-gray-300 rounded" />
            <select value={newService.type} onChange={e => setNewService({ ...newService, type: e.target.value })} className="px-2 py-1 border border-gray-300 rounded">
              <option value="Normal">Normal</option>
              <option value="VIP">VIP</option>
            </select>
          </div>
          <div className="mb-2">
            {newService.priceOptions.map((opt, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input placeholder="Duration" value={opt.duration} onChange={e => {
                  const arr = [...newService.priceOptions];
                  arr[idx].duration = e.target.value;
                  setNewService({ ...newService, priceOptions: arr });
                }} className="px-2 py-1 border border-gray-300 rounded w-28" />
                <input type="number" placeholder="Price" value={opt.price} onChange={e => {
                  const arr = [...newService.priceOptions];
                  arr[idx].price = Number(e.target.value);
                  setNewService({ ...newService, priceOptions: arr });
                }} className="px-2 py-1 border border-gray-300 rounded w-24" />
                <select value={opt.type} onChange={e => {
                  const arr = [...newService.priceOptions];
                  arr[idx].type = e.target.value;
                  setNewService({ ...newService, priceOptions: arr });
                }} className="px-2 py-1 border border-gray-300 rounded">
                  <option value="Hourly">Hourly</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
                <button onClick={() => {
                  const arr = [...newService.priceOptions];
                  arr.splice(idx, 1);
                  setNewService({ ...newService, priceOptions: arr });
                }} className="bg-red-400 hover:bg-red-500 text-white px-2 py-1 rounded">Remove</button>
              </div>
            ))}
            <button onClick={() => setNewService({ ...newService, priceOptions: [...newService.priceOptions, { duration: "", price: 0, type: "Hourly" }] })} className="bg-blue-400 hover:bg-blue-500 text-white px-2 py-1 rounded">Add Price Option</button>
          </div>
          <button onClick={handleAddService} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded mb-4">Add Service</button>
          <ul className="space-y-2">
            {selectedCategory.Services?.map(svc => (
              <li key={svc.id} className="bg-white rounded p-2 flex flex-col gap-1 border border-gray-200">
                {editService?.id === svc.id ? (
                  <div className="flex gap-2 items-center">
                    <input value={editService.name} onChange={e => setEditService({ ...editService, name: e.target.value })} className="flex-1 px-2 py-1 border border-gray-300 rounded" />
                    <select value={editService.type} onChange={e => setEditService({ ...editService, type: e.target.value })} className="px-2 py-1 border border-gray-300 rounded">
                      <option value="Normal">Normal</option>
                      <option value="VIP">VIP</option>
                    </select>
                    <button onClick={() => handleUpdateService(editService)} className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded">Save</button>
                    <button onClick={() => setEditService(null)} className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-2 py-1 rounded">Cancel</button>
                  </div>
                ) : (
                  <div className="flex gap-2 items-center">
                    <b className="flex-1 text-blue-800">{svc.name}</b> <span className="text-xs text-gray-500">({svc.type})</span>
                    <button onClick={() => setEditService(svc)} className="bg-yellow-400 hover:bg-yellow-500 text-white px-2 py-1 rounded">Edit</button>
                    <button onClick={() => handleDeleteService(svc)} className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded">Delete</button>
                  </div>
                )}
                <ul className="ml-4 text-sm text-gray-700">
                  {svc.priceOptions?.map((opt, i) => (
                    <li key={i}>{opt.duration} - <span className="font-semibold">{opt.price}</span> <span className="text-xs">({opt.type})</span></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <button onClick={() => setShowServices(false)} className="mt-4 bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded">Back to Categories</button>
        </div>
      )}
      {error && <div className="text-red-600 mt-4 text-center">{error}</div>}
    </div>
  );
}
