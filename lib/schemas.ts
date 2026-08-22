import { z } from 'zod';


export const PostSchema = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters long' })
    .max(100, { message: 'Title cannot exceed 100 characters' }),
  body: z
    .string()
    .min(15, { message: 'Body must be at least 15 characters long' }),
});


export type PostInput = z.infer<typeof PostSchema>;


export const CommentSchema = z.object({
  username: z
    .string()
    .min(3, { message: 'Username must be at least 3 characters long' }),
  comment: z
    .string()
    .min(5, { message: 'Comment must be at least 5 characters long' }),
});

export type CommentInput = z.infer<typeof CommentSchema>;


export type ActionState<T> =
  | { success: true; message: string; data?: T }
  | { success: false; errors?: Record<string, string[]>; message?: string };