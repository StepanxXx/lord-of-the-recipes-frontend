import { api } from '@/lib/api/client';

export interface Testimonial {
  id: string;
  testimonial: string;
  owner: {
    id: string;
    name: string;
    avatar: string | null;
  };
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data } = await api.get<Testimonial[]>('/testimonials');
  return data;
}
