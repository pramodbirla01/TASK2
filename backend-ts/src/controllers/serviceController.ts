import { Request, Response } from 'express';
import Service from '../models/service';
import ServicePriceOption from '../models/servicePriceOption';

export const createService = async (req: Request, res: Response) => {
  const { categoryId } = req.params;
  const { name, type, priceOptions } = req.body;
  if (!name || !type) return res.status(400).json({ message: 'Name and type are required' });
  const service = await Service.create({ name, type, categoryId: Number(categoryId) });
  if (Array.isArray(priceOptions)) {
    for (const option of priceOptions) {
      await ServicePriceOption.create({ ...option, serviceId: service.id });
    }
  }
  res.status(201).json(service);
};

export const getServices = async (req: Request, res: Response) => {
  const { categoryId } = req.params;
  const services = await Service.findAll({ where: { categoryId }, include: [ServicePriceOption] });
  res.json(services);
};

export const updateService = async (req: Request, res: Response) => {
  const { categoryId, serviceId } = req.params;
  const { name, type, priceOptions } = req.body;
  const service = await Service.findOne({ where: { id: serviceId, categoryId } });
  if (!service) return res.status(404).json({ message: 'Service not found' });
  service.name = name || service.name;
  service.type = type || service.type;
  await service.save();
  if (Array.isArray(priceOptions)) {
    await ServicePriceOption.destroy({ where: { serviceId: service.id } });
    for (const option of priceOptions) {
      await ServicePriceOption.create({ ...option, serviceId: service.id });
    }
  }
  res.json(service);
};

export const deleteService = async (req: Request, res: Response) => {
  const { categoryId, serviceId } = req.params;
  const service = await Service.findOne({ where: { id: serviceId, categoryId } });
  if (!service) return res.status(404).json({ message: 'Service not found' });
  await service.destroy();
  res.json({ message: 'Service deleted' });
};
