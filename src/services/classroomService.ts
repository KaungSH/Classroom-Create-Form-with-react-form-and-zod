import axios from 'axios';
import type { ClassroomCreateResponse, MarkVisibility } from '../types/classroom';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
});

export interface CreateClassroomPayload {
  name: string;
  subject: string;
  description?: string;
  markVisibility: MarkVisibility;
  bannerPart?: File;
}

export async function createClassroom(payload: CreateClassroomPayload) {
  const formData = new FormData();
  formData.append('name', payload.name);
  formData.append('subject', payload.subject);
  formData.append('description', payload.description ?? '');

  if (payload.bannerPart) {
    formData.append('bannerPart', payload.bannerPart);
  }

  const response = await api.post<ClassroomCreateResponse>(
    '/classroom/create',
    formData
  );
  return response.data;
}
