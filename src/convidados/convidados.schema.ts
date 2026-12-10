import { z } from 'zod';

export const convidadoSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  idade: z.number().int('Idade deve ser um número inteiro').positive('Idade deve ser positiva'),
  email: z.string().email('E-mail inválido'),
  telefone: z.string().optional(),
});

export const atualizarConvidadoSchema = convidadoSchema.partial();