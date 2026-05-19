import axiosInstance from './axiosInstance';
import type { Host, HostRequest } from '../types';

const hostRepository = {
  findAll: () =>
    axiosInstance.get<Host[]>('/hosts').then(r => r.data),

  findById: (id: number) =>
    axiosInstance.get<Host>(`/hosts/${id}`).then(r => r.data),

  // NOTE: These endpoints need to be added to the Spring backend
  create: (data: HostRequest) =>
    axiosInstance.post<Host>('/hosts/add', data).then(r => r.data),

  update: (id: number, data: HostRequest) =>
    axiosInstance.put<Host>(`/hosts/${id}/edit`, data).then(r => r.data),

  deleteById: (id: number) =>
    axiosInstance.delete<Host>(`/hosts/${id}/delete`).then(r => r.data),
};

export default hostRepository;
