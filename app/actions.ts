'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { PostSchema, CommentSchema, ActionState } from '../lib/schemas';


export async function createPostAction(
  prevState: ActionState<null> | null,
  formData: FormData
): Promise<ActionState<null>> {
  const rawData = {
    title: formData.get('title'),
    body: formData.get('body'),
  };

  const validatedFields = PostSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please fix the errors below.',
    };
  }

  console.log('--- POST CREATED ---', validatedFields.data);
  revalidatePath('/');
  redirect('/');
}


export async function addCommentAction(
  postId: number,
  prevState: ActionState<null> | null,
  formData: FormData
): Promise<ActionState<null>> {
  const rawData = {
    username: formData.get('username'),
    comment: formData.get('comment'),
  };

  const validatedFields = CommentSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to add comment. Check validation errors.',
    };
  }

  console.log(`--- COMMENT ADDED FOR POST #${postId} ---`, validatedFields.data);
  revalidatePath(`/blog/${postId}`);
  
  return {
    success: true,
    message: 'Comment added successfully!',
  };
}