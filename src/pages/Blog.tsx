import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { blogPosts, BlogPost } from '../data/blog';
import {
  auth,
  collection,
  db,
  googleProvider,
  serverTimestamp,
  signInWithPopup,
} from '../lib/firebase';
import { useBlogComments } from '../hooks/useBlogComments';
import { safeCreateDocument } from '../lib/reliability/firebaseOps';
import FeatureErrorPanel from '../components/FeatureErrorPanel';
import NotFound from './NotFound';
import BandHead from '../components/BandHead';
import { toDisplayMessage, toSignInMessage } from '../lib/reliability/messages';
import { ReliabilityError } from '../lib/reliability/types';
import { SettledWrite } from '../lib/reliability/pendingWrite';
import { safeGetItem, safeRemoveItem, safeSetItem } from '../lib/safeStorage';

function calculateReadTime(html: string): string {
  const wordsPerMinute = 225;
  const text = html.replace(/<[^>]+>/g, ' ');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

/** '2026-07-31' -> '31 Jul 2026'. Parsed as UTC so the day never shifts by time zone. */
function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Kind, date and read time on one quiet line. */
function PostMeta({ post }: { post: BlogPost }) {
  return (
    <>
      {post.kind}, <time dateTime={post.date}>{formatPostDate(post.date)}</time>,{' '}
      {calculateReadTime(post.content)}
    </>
  );
}

// The opening drawing shows the public scores from this post (its first chart).
const CHART_POST = 'debugging-my-way-to-a-better-kaggle-score';
const CHART_SCORES = [
  { score: 0.81, note: 'No repair yet' },
  { score: 0.817, note: 'Graph repair fixed' },
  { score: 0.795, note: 'Threshold change, undone' },
  { score: 0.827, note: 'Paths smoothed' },
];
const chartTop = (score: number) => 24 + ((0.827 - score) / (0.827 - 0.795)) * 44;

function ScoreDrawing() {
  const points = CHART_SCORES.map(({ score }, i) => `${12.5 + i * 25},${chartTop(score)}`);
  return (
    <div className="bg-field pb-5">
      <div
        className="relative mx-auto h-[300px] sm:h-[260px] max-w-[1240px]"
        role="img"
        aria-label={`Line of four public scores: ${CHART_SCORES.map((s) => `${s.score.toFixed(3)}, ${s.note.toLowerCase()}`).join('; ')}`}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          <polyline
            points={points.join(' ')}
            fill="none"
            stroke="#3d6bff"
            strokeWidth={6}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {CHART_SCORES.map(({ score, note }, i) => (
          <div
            key={score}
            aria-hidden="true"
            className="absolute w-1/4 px-1.5 text-center"
            style={{ left: `${i * 25}%`, top: `${chartTop(score)}%` }}
          >
            <i className="absolute left-1/2 top-0 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-md bg-white" />
            <b className="mt-4 block text-[20px] leading-tight sm:text-[26px]">
              {score.toFixed(3)}
            </b>
            <span className="block text-[15px] leading-tight text-[#cfd7f5]">{note}</span>
          </div>
        ))}
      </div>
      <p className="mx-auto px-4 text-center text-[15px] text-[#cfd7f5]">
        One Kaggle entry, four submissions, public score.{' '}
        <Link to={`/blog/${CHART_POST}`} className="text-white underline underline-offset-4">
          Read how it got there
        </Link>
      </p>
    </div>
  );
}

export default function Blog() {
  // The open post lives in the URL (/blog/:postId), so it survives refresh, can be
  // shared, and Back returns to the list.
  const { postId } = useParams();
  const selectedPost: BlogPost | null = postId
    ? (blogPosts.find((post) => post.id === postId) ?? null)
    : null;
  const {
    comments,
    loading: commentsLoading,
    error: commentsError,
    retry: retryComments,
  } = useBlogComments(selectedPost?.id ?? null);
  const [newComment, setNewComment] = useState('');
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isQueued, setIsQueued] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);
  const [commentSubmitError, setCommentSubmitError] = useState<ReliabilityError | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    if (selectedPost) document.title = `${selectedPost.title} | Tuan Nguyen`;
    else if (postId) document.title = 'Post Not Found | Tuan Nguyen';
  }, [selectedPost, postId]);

  useEffect(() => {
    if (selectedPost) {
      const cached = safeGetItem(`blog_comment_draft_${selectedPost.id}`);
      setNewComment(cached || '');
    } else {
      setNewComment('');
    }
    setCommentSubmitError(null);
  }, [selectedPost]);

  const handleCommentChange = (text: string) => {
    setNewComment(text);
    if (selectedPost) {
      safeSetItem(`blog_comment_draft_${selectedPost.id}`, text);
    }
  };

  useEffect(() => {
    if (!selectedPost) {
      setScrollPercent(0);
      return;
    }

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollPercent((window.scrollY / totalHeight) * 100);
      } else {
        setScrollPercent(0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedPost]);

  const handleLogin = async () => {
    setSignInError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      // The comment draft is in storage, so a failed sign-in loses nothing.
      setSignInError(toSignInMessage(error));
    }
  };

  const handlePostComment = async () => {
    const comment = newComment.trim();
    if (!comment || !user || !selectedPost) return;

    setIsSubmitting(true);
    setCommentSubmitError(null);

    const postId = selectedPost.id;
    const outcome = await safeCreateDocument(
      collection(db, `blog_posts/${selectedPost.id}/comments`),
      {
        postId: selectedPost.id,
        authorName: user.displayName || 'Anonymous',
        text: comment,
        createdAt: serverTimestamp(),
      },
      `blog_posts/${selectedPost.id}/comments`,
    );

    // Offline: wait for the queued original write instead of retrying (duplicates).
    let result: SettledWrite;
    if (outcome.status === 'queued') {
      setIsQueued(true);
      result = await outcome.settled;
      setIsQueued(false);
    } else {
      result = outcome;
    }

    setIsSubmitting(false);
    if (result.status === 'failed') {
      setCommentSubmitError(result.error);
      return;
    }
    safeRemoveItem(`blog_comment_draft_${postId}`);
    setNewComment('');
  };

  if (postId && !selectedPost) {
    return (
      <NotFound
        eyebrow="Writing"
        message="That post doesn't exist. It may have been renamed or removed."
        backTo="/blog"
        backLabel="Back to all posts"
      />
    );
  }

  if (!selectedPost) {
    return (
      <>
        <header className="hero">
          <div className="hero-text">
            <h1>
              Notes from <span className="hand">the work.</span>
            </h1>
            <p className="lead">
              What I learned building, competing and debugging, written up while it was fresh.
            </p>
          </div>
          {blogPosts.some((post) => post.id === CHART_POST) && <ScoreDrawing />}
        </header>

        <section className="band" aria-labelledby="notes-heading">
          <BandHead
            id="notes-heading"
            kicker="Latest notes"
            title="What the work taught me, mistakes included"
          >
            Short write-ups with the numbers and the dead ends left in. You can comment under each
            one.
          </BandHead>
          <ul className="grid gap-6 min-[901px]:grid-cols-2">
            {blogPosts.map((post) => (
              <li key={post.id} className="card">
                <p className="small mb-1">
                  <PostMeta post={post} />
                </p>
                <h3 className="text-[26px] leading-[1.15]">{post.title}</h3>
                <p className="mt-1.5">{post.excerpt}</p>
                <p className="small mt-3">{post.tags.join(', ')}</p>
                <div className="card-links">
                  <Link to={`/blog/${post.id}`} className="btn" aria-label={`Read: ${post.title}`}>
                    Read the note
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </>
    );
  }

  return (
    <>
      {/* Reading progress */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 h-1" aria-hidden="true">
        <div className="h-full bg-sky" style={{ width: `${scrollPercent}%` }} />
      </div>

      <header className="band band-deep">
        <div className="!max-w-[760px]">
          <Link to="/blog" className="link">
            All notes
          </Link>
          <h1 className="mt-6">{selectedPost.title}</h1>
          <p className="mt-5 opacity-85">
            <PostMeta post={selectedPost} />
          </p>
        </div>
      </header>

      {/* Post content is authored HTML from src/data/blog.ts, never user input, so
          dangerouslySetInnerHTML carries no injection risk here. */}
      <article className="band">
        <div
          className="blog-article !max-w-[760px]"
          dangerouslySetInnerHTML={{ __html: selectedPost.content }}
        />
      </article>

      <section className="band band-pale" aria-labelledby="comments-heading">
        <div className="!max-w-[760px] space-y-6">
          <div>
            <p className="kicker">Comments</p>
            <h2 id="comments-heading">
              {comments.length > 0 ? `Comments (${comments.length})` : 'What do you think?'}
            </h2>
          </div>
          {!user ? (
            <div className="rounded-[20px] bg-white p-6">
              <p>Sign in with Google to leave a comment.</p>
              {signInError ? (
                <p role="alert" className="mt-2 font-semibold text-red-700">
                  {signInError}
                </p>
              ) : null}
              <button type="button" onClick={handleLogin} className="btn mt-4">
                {signInError ? 'Try again' : 'Sign in with Google'}
              </button>
            </div>
          ) : (
            <div className="space-y-4 rounded-[20px] bg-white p-6">
              <div className="flex items-center gap-3">
                {user.photoURL && (
                  <img src={user.photoURL} alt="" className="h-9 w-9 rounded-full" />
                )}
                <p className="font-semibold">{user.displayName}</p>
              </div>
              <textarea
                value={newComment}
                onChange={(e) => handleCommentChange(e.target.value)}
                disabled={isSubmitting}
                aria-label="Your comment"
                className="field-input"
                placeholder="Share your thoughts..."
                rows={3}
                maxLength={2000}
              />
              {isQueued ? (
                <p role="status" className="rounded-xl bg-sky-light px-4 py-3">
                  You're offline. Your comment is saved and will post automatically when you
                  reconnect. Keep this tab open.
                </p>
              ) : null}
              {commentSubmitError ? (
                <p role="alert" className="font-semibold text-red-700">
                  Failed to post comment: {toDisplayMessage(commentSubmitError).detail}
                </p>
              ) : null}
              <button
                type="button"
                onClick={handlePostComment}
                disabled={isSubmitting || !newComment.trim()}
                className="btn"
              >
                {isQueued
                  ? 'Waiting for connection...'
                  : isSubmitting
                    ? 'Posting...'
                    : 'Post comment'}
              </button>
            </div>
          )}

          {commentsLoading ? <p className="text-soft">Loading comments…</p> : null}

          {commentsError ? (
            <FeatureErrorPanel
              title="Comments unavailable"
              detail={commentsError}
              cta="Retry"
              onRetry={retryComments}
            />
          ) : null}

          {!commentsLoading && !commentsError && comments.length === 0 ? (
            <p className="text-soft">No comments yet. Yours can be the first.</p>
          ) : null}

          {!commentsLoading && !commentsError
            ? comments.map((comment) => (
                <div key={comment.id} className="rounded-[20px] bg-white p-6">
                  <p className="small">
                    <span className="text-[17px] font-semibold text-deep">
                      {comment.authorName}
                    </span>
                    ,{' '}
                    {comment.createdAt && typeof comment.createdAt.toDate === 'function'
                      ? comment.createdAt.toDate().toLocaleDateString()
                      : new Date().toLocaleDateString()}
                  </p>
                  <p className="mt-1.5">{comment.text}</p>
                </div>
              ))
            : null}
        </div>
      </section>
    </>
  );
}
