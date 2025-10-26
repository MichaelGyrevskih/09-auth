import { api } from './api';
import { User } from '../../types/user';

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface UpdateUserRequest {
  username: string;
}

// Note types
export interface Note {
  id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNoteRequest {
  title: string;
  content: string;
  tag: string;
}

export interface NotesResponse {
  notes: Note[];
  totalPages: number;
  currentPage: number;
}

// Auth functions
export const register = async (data: RegisterRequest): Promise<User> => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

export const login = async (data: LoginRequest): Promise<User> => {
  const response = await api.post('/auth/login', data);
  return response.data;
};

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout');
};

export const checkSession = async (): Promise<User | null> => {
  try {
    const response = await api.get('/auth/session');
    return response.data;
  } catch (error) {
    return null;
  }
};

// User functions
export const getMe = async (): Promise<User> => {
  const response = await api.get('/users/me');
  return response.data;
};

export const updateMe = async (data: UpdateUserRequest): Promise<User> => {
  const response = await api.patch('/users/me', data);
  return response.data;
};

// Note functions
export const fetchNotes = async (params?: {
  search?: string;
  page?: number;
  tag?: string;
}): Promise<NotesResponse> => {
  const response = await api.get('/notes', { params: { ...params, perPage: 12 } });
  return response.data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const response = await api.get(`/notes/${id}`);
  return response.data;
};

export const createNote = async (data: CreateNoteRequest): Promise<Note> => {
  const response = await api.post('/notes', data);
  return response.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const response = await api.delete(`/notes/${id}`);
  return response.data;
};
