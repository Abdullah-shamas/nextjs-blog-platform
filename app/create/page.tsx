import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export default function CreatePostPage() {
  
  async function createPostAction(formData: FormData) {
    'use server'; 

    const title = formData.get('title') as string;
    const body = formData.get('body') as string;

    
    console.log('--- NEW POST SUBMITTED (SERVER ACTION) ---');
    console.log('Title:', title);
    console.log('Body:', body);
    console.log('-----------------------------------------');

    
    revalidatePath('/');

    
    redirect('/');
  }

  return (
    <main className="container">
      
      <Link href="/" className="btn-back">
        ← Back to All Posts
      </Link>

      <div className="form-card">
        <h1 className="form-title">Create a New Post</h1>

        
        <form action={createPostAction} className="post-form">
          <div className="form-group">
            <label htmlFor="title">Post Title</label>
            <input
              type="text"
              id="title"
              name="title"
              required
              placeholder="Enter post title..."
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Post Body</label>
            <textarea
              id="body"
              name="body"
              required
              rows={5}
              placeholder="Write your post content here..."
              className="form-input form-textarea"
            />
          </div>

          <button type="submit" className="btn-submit">
            Publish Post
          </button>
        </form>
      </div>
    </main>
  );
}