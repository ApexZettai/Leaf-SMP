
import { z } from 'zod';
import { insertUpdateSchema, updates } from './schema';

export const api = {
  updates: {
    list: {
      method: 'GET' as const,
      path: '/api/updates' as const,
      responses: {
        200: z.array(z.custom<typeof updates.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/updates' as const,
      input: insertUpdateSchema.extend({
        password: z.string() // Simple password protection as requested
      }),
      responses: {
        201: z.custom<typeof updates.$inferSelect>(),
        401: z.object({ message: z.string() }),
        400: z.object({ message: z.string() }),
      },
    },
  },
  status: {
    get: {
      method: 'GET' as const,
      path: '/api/status' as const,
      responses: {
        200: z.object({
          online: z.boolean(),
          players: z.object({
            online: z.number(),
            max: z.number(),
          }),
          version: z.string().optional(),
          motd: z.string().optional(),
        }),
      },
    },
  }
};
