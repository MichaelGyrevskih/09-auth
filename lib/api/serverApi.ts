import { api } from './api';
import { User } from '../../types/user';

// Note types
export interface Note {
  id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotesResponse {
  notes: Note[];
  totalPages: number;
  currentPage: number;
}

// Server-side functions that include cookies in headers
export const fetchNotes = async (cookies: string, params?: {
  search?: string;
  page?: number;
  tag?: string;
}): Promise<NotesResponse> => {
  const response = await api.get('/notes', { 
    params: { ...params, perPage: 12 },
    headers: { Cookie: cookies }
  });
  return response.data;
};

export const fetchNoteById = async (id: string, cookies: string): Promise<Note> => {
  const response = await api.get(`/notes/${id}`, {
    headers: { Cookie: cookies }
  });
  return response.data;
};

export const getMe = async (cookies: string): Promise<User> => {
  const response = await api.get('/users/me', {
    headers: { Cookie: cookies }
  });
  return response.data;
};

export const checkSession = async (cookies: string): Promise<User | null> => {
  try {
    const response = await api.get('/auth/session', {
      headers: { Cookie: cookies }
    });
    return response.data;
  } catch (error) {
    return null;
  }
};
