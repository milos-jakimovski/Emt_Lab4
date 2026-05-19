import axiosInstance from './axiosInstance';
import type { Accommodation, AccommodationRequest } from '../types';

const accommodationRepository = {
  findAll: () =>
    axiosInstance.get<Accommodation[]>('/accommodations').then(r => r.data),

  findById: (id: number) =>
    axiosInstance.get<Accommodation>(`/accommodations/${id}`).then(r => r.data),

  create: (data: AccommodationRequest) =>
    axiosInstance.post<Accommodation>('/accommodations/add', data).then(r => r.data),

  update: (id: number, data: AccommodationRequest) =>
    axiosInstance.put<Accommodation>(`/accommodations/${id}/edit`, data).then(r => r.data),

  deleteById: (id: number) =>
    axiosInstance.delete<Accommodation>(`/accommodations/${id}/delete`).then(r => r.data),

  book: (id: number) =>
    axiosInstance.put<Accommodation>(`/accommodations/${id}/book`).then(r => r.data),
};

export default accommodationRepository;
