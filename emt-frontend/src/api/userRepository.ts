import axiosInstance from './axiosInstance';
import type { LoginRequest, LoginResponse, RegisterRequest, User } from '../types';

const userRepository = {
  login: (data: LoginRequest) =>
    axiosInstance.post<LoginResponse>('/user/login', data).then(r => r.data),

  register: (data: RegisterRequest) =>
    axiosInstance.post<User>('/user/register', data).then(r => r.data),

  me: () =>
    axiosInstance.get<User>('/user/me').then(r => r.data),
};

export default userRepository;
