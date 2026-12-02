import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().trim().min(3, 'Mínimo 3 caracteres'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
