'use client';

import { useActionState, useRef, useEffect } from 'react';
import { addCommentAction } from '../app/actions';

interface CommentFormProps {
  postId: number;
}

export function CommentForm({ postId }: CommentFormProps) {
  const actionWithId = addCommentAction.bind(null, postId);
  const [state, formAction, isPending] = useActionState(actionWithId, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state]);

  // Type narrow helper
  const errors = state && !state.success ? state.errors : undefined;

  return (
    <div className="comment-form-container">
      <h3>Leave a Comment</h3>

      {state?.success === true && (
        <div className="alert-success">{state.message}</div>
      )}
      {state?.success === false && state.message && (
        <div className="alert-error">{state.message}</div>
      )}

      <form ref={formRef} action={formAction} className="comment-form">
        <div className="form-group">
          <label htmlFor="username">Your Name</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="e.g. John Doe (min 3 chars)"
            className="form-input"
          />
          {errors?.username && (
            <span className="error-text">{errors.username[0]}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="comment">Comment</label>
          <textarea
            id="comment"
            name="comment"
            rows={3}
            placeholder="Write your feedback (min 5 chars)..."
            className="form-input form-textarea"
          />
          {errors?.comment && (
            <span className="error-text">{errors.comment[0]}</span>
          )}
        </div>

        <button type="submit" disabled={isPending} className="btn-submit">
          {isPending ? 'Submitting...' : 'Submit Comment'}
        </button>
      </form>
    </div>
  );
}