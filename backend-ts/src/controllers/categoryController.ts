import { Request, Response } from 'express';
import Category from '../models/category';
import Service from '../models/service';

export const createCategory = async (req: Request, res: Response) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: 'Category name is required' });
  const exists = await Category.findOne({ where: { name } });
  if (exists) return res.status(409).json({ message: 'Category already exists' });
  const category = await Category.create({ name });
  res.status(201).json(category);
};

export const getCategories = async (_req: Request, res: Response) => {
  const categories = await Category.findAll();
  res.json(categories);
};

export const updateCategory = async (req: Request, res: Response) => {
  const { categoryId } = req.params;
  const { name } = req.body;
  const category = await Category.findByPk(categoryId);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  category.name = name || category.name;
  await category.save();
  res.json(category);
};

export const deleteCategory = async (req: Request, res: Response) => {
  const { categoryId } = req.params;
  const category = await Category.findByPk(categoryId, { include: [Service] });
  if (!category) return res.status(404).json({ message: 'Category not found' });
  if ((category as any).Services && (category as any).Services.length > 0) {
    return res.status(400).json({ message: 'Cannot delete category with services' });
  }
  await category.destroy();
  res.json({ message: 'Category deleted' });
};
