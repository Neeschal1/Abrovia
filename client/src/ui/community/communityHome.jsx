import React, { useState } from "react";
import {
  MessageCircle,
  Heart,
  Flag,
  MoreHorizontal,
  Send,
  ChevronUp,
  ChevronDown,
  Bookmark,
  Share2,
  ShieldCheck,
  Image as ImageIcon,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const DemoPosts = [
  {
    id: 1,
    author: "Aayush Karki",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    category: "University",
    time: "2 hours ago",
    verified: true,
    content:
      "I recently got my admit from the University of Texas at Dallas for MS in Computer Science. The application process was much easier than I expected. Happy to help anyone who is applying there.",
    images: [
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    ],
    likes: 42,
    votes: 18,
    reports: 0,
    comments: [
      {
        id: 1,
        author: "Riya Thapa",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
        text: "Congratulations! What was your approximate GPA?",
        time: "1 hour ago",
      },
      {
        id: 2,
        author: "Sujan Bista",
        avatar:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
        text: "Did you get any scholarship?",
        time: "45 min ago",
      },
    ],
  },

  {
    id: 2,
    author: "Sneha Adhikari",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80",
    category: "Visa",
    time: "5 hours ago",
    verified: false,
    content:
      "For those who recently attended their F1 visa interview, what kind of questions were you asked? Would really appreciate some recent experiences from Nepali students.",
    images: [],
    likes: 31,
    votes: 26,
    reports: 1,
    comments: [
      {
        id: 1,
        author: "Prabin Shrestha",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
        text: "They mostly asked about university, program, funding and future plans in my case.",
        time: "3 hours ago",
      },
    ],
  },

  {
    id: 3,
    author: "Anonymous Student",
    avatar: null,
    category: "Scholarship",
    time: "Yesterday",
    verified: false,
    anonymous: true,
    content:
      "Has anyone received a full tuition scholarship for an MS in AI or Software Engineering with around 3.4–3.5 GPA? Looking for universities where this is actually realistic.",
    images: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    ],
    likes: 57,
    votes: 39,
    reports: 0,
    comments: [
      {
        id: 1,
        author: "Bibek Joshi",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
        text: "You should definitely look into assistantship-based funding as well.",
        time: "Yesterday",
      },
      {
        id: 2,
        author: "Abrovia",
        avatar: "/logo.png",
        admin: true,
        text: "You can also compare universities based on your academic profile through Abrovia.",
        time: "Yesterday",
      },
    ],
  },
];

const CommunityHome = () => {
  const [posts, setPosts] = useState(DemoPosts);
  const [likedPosts, setLikedPosts] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);
  const [expandedComments, setExpandedComments] = useState([]);
  const [commentText, setCommentText] = useState({});

  const toggleLike = (postId) => {
    setLikedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const toggleSave = (postId) => {
    setSavedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const toggleComments = (postId) => {
    setExpandedComments((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const addComment = (postId) => {
    const text = commentText[postId]?.trim();

    if (!text) return;

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: Date.now(),
                  author: "You",
                  avatar: null,
                  text,
                  time: "Just now",
                },
              ],
            }
          : post
      )
    );

    setCommentText((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  return (
    <section className="w-full bg-background">

      {/* Page Header */}
      

      {/* Composer */}
      <div className="mb-6">
        <CommunityPostComposer />
      </div>
      {/* <div className="mb-4 flex items-center justify-between">

        <div>
          <h2 className="text-base font-semibold text-text">
            Community Feed
          </h2>

          <p className="mt-0.5 text-[11px] text-mutedtext">
            Recent experiences and discussions from students
          </p>
        </div>

        <select className="rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-text outline-none">
          <option>Latest</option>
          <option>Most Popular</option>
          <option>Most Discussed</option>
          <option>Most Voted</option>
        </select>
      </div> */}

      {/* Posts */}
      <div className="space-y-5">
        {posts.map((post) => (
          <CommunityPost
            key={post.id}
            post={post}
            liked={likedPosts.includes(post.id)}
            saved={savedPosts.includes(post.id)}
            commentsExpanded={expandedComments.includes(post.id)}
            commentText={commentText[post.id] || ""}
            onLike={() => toggleLike(post.id)}
            onSave={() => toggleSave(post.id)}
            onToggleComments={() => toggleComments(post.id)}
            onCommentChange={(value) =>
              setCommentText((prev) => ({
                ...prev,
                [post.id]: value,
              }))
            }
            onCommentSubmit={() => addComment(post.id)}
          />
        ))}
      </div>

      {/* Load More */}
      
    </section>
  );
};

const CommunityStat = ({ label, value, icon }) => {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primarylight text-primary">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-lg font-semibold text-text">
        {value}
      </p>

      <p className="mt-0.5 text-[11px] text-mutedtext">
        {label}
      </p>
    </div>
  );
};

const CommunityPost = ({
  post,
  liked,
  saved,
  commentsExpanded,
  commentText,
  onLike,
  onSave,
  onToggleComments,
  onCommentChange,
  onCommentSubmit,
}) => {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">

      {/* Post Header */}
      <div className="flex items-start justify-between p-5 pb-3">

        <div className="flex min-w-0 items-center gap-3">

          {/* Avatar */}
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-primarylight">
            {post.avatar ? (
              <img
                src={post.avatar}
                alt={post.author}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-bold text-primary">
                A
              </div>
            )}
          </div>

          {/* User */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">

              <h3 className="truncate text-sm font-semibold text-text">
                {post.author}
              </h3>

              {post.verified && (
                <CheckCircle2
                  size={14}
                  className="fill-primary text-white"
                />
              )}

              {post.admin && (
                <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-[9px] font-semibold text-secondarydark">
                  ADMIN
                </span>
              )}
            </div>

            <div className="mt-0.5 flex items-center gap-2 text-[10px] text-mutedtext">
              <span>{post.time}</span>
              <span>•</span>
              <span>{post.category}</span>
            </div>
          </div>
        </div>

        {/* More */}
        <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-mutedtext transition hover:bg-background hover:text-text">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Post Content */}
      <div className="px-5">
        <p className="whitespace-pre-line text-sm leading-6 text-text">
          {post.content}
        </p>
      </div>

      {/* Images */}
      {post.images?.length > 0 && (
        <div
          className={`mt-4 grid gap-1 overflow-hidden ${
            post.images.length === 1
              ? "grid-cols-1"
              : "grid-cols-2"
          }`}
        >
          {post.images.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden ${
                post.images.length === 1
                  ? "max-h-[430px]"
                  : "aspect-square"
              }`}
            >
              <img
                src={image}
                alt={`Post image ${index + 1}`}
                className="h-full w-full object-cover transition duration-300 hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>
      )}

      {/* Engagement Summary */}
      <div className="flex items-center justify-between px-5 py-3 text-[10px] text-mutedtext">

        <div className="flex items-center gap-3">

          <span>
            {post.likes + (liked ? 1 : 0)} likes
          </span>

          <span>
            {post.comments.length} comments
          </span>

          <span>
            {post.votes} votes
          </span>
        </div>

        <span>
          {post.reports} reports
        </span>
      </div>

      {/* Action Bar */}
      <div className="mx-5 border-t border-border">

        <div className="grid grid-cols-4">

          {/* Like */}
          <PostAction
            icon={<Heart size={17} />}
            label="Like"
            active={liked}
            onClick={onLike}
          />

          {/* Comment */}
          <PostAction
            icon={<MessageCircle size={17} />}
            label="Comment"
            onClick={onToggleComments}
          />

          {/* Save */}
          <PostAction
            icon={<Bookmark size={17} />}
            label="Save"
            active={saved}
            onClick={onSave}
          />

          {/* Report */}
          <PostAction
            icon={<Flag size={16} />}
            label="Report"
          />
        </div>
      </div>

      {/* Voting Section */}
      <div className="mx-5 mb-4 mt-3 flex items-center justify-between rounded-xl bg-background px-3 py-2.5">

        <div>
          <p className="text-[11px] font-semibold text-text">
            Was this post helpful?
          </p>

          <p className="mt-0.5 text-[9px] text-mutedtext">
            Vote to help useful discussions reach more students.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">

          <button className="flex h-7 w-7 items-center justify-center rounded-md text-mutedtext transition hover:bg-primarylight hover:text-primary">
            <ChevronUp size={17} />
          </button>

          <span className="min-w-[25px] text-center text-xs font-semibold text-text">
            {post.votes}
          </span>

          <button className="flex h-7 w-7 items-center justify-center rounded-md text-mutedtext transition hover:bg-primarylight hover:text-primary">
            <ChevronDown size={17} />
          </button>
        </div>
      </div>

      {/* Comments */}
      {commentsExpanded && (
        <div className="border-t border-border bg-background/50 px-5 py-4">

          <div className="space-y-4">

            {post.comments.map((comment) => (
              <div
                key={comment.id}
                className="flex items-start gap-2.5"
              >

                <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full bg-primarylight">
                  {comment.avatar ? (
                    <img
                      src={comment.avatar}
                      alt={comment.author}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[9px] font-bold text-primary">
                      A
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">

                  <div className="rounded-xl bg-surface px-3 py-2.5">

                    <div className="flex items-center gap-1.5">
                      <p className="text-[11px] font-semibold text-text">
                        {comment.author}
                      </p>

                      {comment.admin && (
                        <span className="rounded-full bg-primarylight px-1.5 py-0.5 text-[8px] font-semibold text-primary">
                          Abrovia
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs leading-5 text-mutedtext">
                      {comment.text}
                    </p>
                  </div>

                  <div className="mt-1 px-2 text-[9px] text-mutedtext">
                    {comment.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Comment */}
          <div className="mt-4 flex items-center gap-2">

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primarylight text-[10px] font-semibold text-primary">
              Y
            </div>

            <div className="flex flex-1 items-center rounded-xl border border-border bg-surface px-3">

              <input
                value={commentText}
                onChange={(e) => onCommentChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onCommentSubmit();
                  }
                }}
                placeholder="Write a reply..."
                className="h-10 min-w-0 flex-1 bg-transparent text-xs text-text outline-none placeholder:text-mutedtext"
              />

              <button
                onClick={onCommentSubmit}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-primary transition hover:bg-primarylight"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Post Footer */}
      <div className="flex items-center justify-between border-t border-border px-5 py-3">

        <div className="flex items-center gap-1.5 text-[9px] text-mutedtext">
          <ShieldCheck size={12} className="text-success" />
          Moderated by Abrovia
        </div>

        <button className="flex items-center gap-1.5 text-[9px] font-medium text-mutedtext transition hover:text-primary">
          <Share2 size={12} />
          Share
        </button>
      </div>
    </article>
  );
};

const PostAction = ({
  icon,
  label,
  active = false,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 py-3 text-[11px] font-medium transition ${
        active
          ? "text-primary"
          : "text-mutedtext hover:text-primary"
      }`}
    >
      {icon}
      <span className="hidden min-[380px]:inline">{label}</span>
    </button>
  );
};

/* --------------------------------------------------
   Your existing composer from the previous component
-------------------------------------------------- */

const CommunityPostComposer = () => {
  const [content, setContent] = useState("");

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">

      <div className="flex items-start gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primarylight text-sm font-bold text-primary">
          Y
        </div>

        <div className="flex-1">
          <h3 className="text-sm font-semibold text-text">
            Post what you've got...
          </h3>

          <p className="mt-0.5 text-[10px] text-mutedtext">
            Share an experience, ask a question, or help another student.
          </p>
        </div>
      </div>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What's on your mind about studying abroad?"
        rows={3}
        className="mt-4 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-mutedtext focus:border-primary focus:ring-2 focus:ring-primary/10"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

        <div className="flex items-center gap-2">

          <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-medium text-mutedtext transition hover:bg-primarylight hover:text-primary">
            <ImageIcon size={16} />
            Photo
          </button>

          <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-medium text-mutedtext transition hover:bg-primarylight hover:text-primary">
            <ShieldCheck size={16} />
            Post anonymously
          </button>
        </div>

        <button
          disabled={!content.trim()}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-primarydark disabled:cursor-not-allowed disabled:opacity-50"
        >
          Post
          <Send size={14} />
        </button>
      </div>
    </div>
  );
};

export default CommunityHome;