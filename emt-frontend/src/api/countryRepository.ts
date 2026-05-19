import axiosInstance from './axiosInstance';
import type { Country, CountryRequest } from '../types';

const countryRepository = {
  findAll: () =>
    axiosInstance.get<Country[]>('/countries').then(r => r.data),

  findById: (id: number) =>
    axiosInstance.get<Country>(`/countries/${id}`).then(r => r.data),

  // NOTE: These endpoints need to be added to the Spring backend
  create: (data: CountryRequest) =>
    axiosInstance.post<Country>('/countries/add', data).then(r => r.data),

  update: (id: number, data: CountryRequest) =>
    axiosInstance.put<Country>(`/countries/${id}/edit`, data).then(r => r.data),

  deleteById: (id: number) =>
    axiosInstance.delete<Country>(`/countries/${id}/delete`).then(r => r.data),
};

export default countryRepository;
