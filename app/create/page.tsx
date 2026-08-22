'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { createPostAction } from '../actions';

export default function CreatePostPage() {
  const [state, formAction, isPending] = useActionState(createPostAction, null);

  return (
    <main className="container">
      <Link href="/" className="btn-back">
        ← Back to All Posts
      </Link>

      <div className="form-card">
        <h1 className="form-title">Create a New Post</h1>

        
        {state?.success === false && state.message && (
          <div className="alert-error">{state.message}</div>
        )}

        <form action={formAction} className="post-form">
          
          <div className="form-group">
            <label htmlFor="title">Post Title</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Enter post title (min 5 characters)..."
              className="form-input"
            />
            {state?.errors?.title && (
              <span className="error-text">{state.errors.title[0]}</span>
            )}
          </div>

          
          <div className="form-group">
            <label htmlFor="body">Post Body</label>
            <textarea
              id="body"
              name="body"
              rows={5}
              placeholder="Write your post content (min 15 characters)..."
              className="form-input form-textarea"
            />
            {state?.errors?.body && (
              <span className="error-text">{state.errors.body[0]}</span>
            )}
          </div>

          <button type="submit" disabled={isPending} className="btn-submit">
            {isPending ? 'Publishing...' : 'Publish Post'}
          </button>
        </form>
      </div>
    </main>
  );
}