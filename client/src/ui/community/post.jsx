
import React, { useRef, useState } from "react";
import {
  ImagePlus,
  X,
  Send,
  Globe2,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const CommunityPostComposer = ({ user }) => {
  const fileInputRef = useRef(null);

  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);
  const [category, setCategory] = useState("General");
  const [showCategories, setShowCategories] = useState(false);
  const [anonymous, setAnonymous] = useState(false);

  const categories = [
    "General",
    "University",
    "Application",
    "Visa",
    "Scholarship",
    "IELTS / TOEFL",
    "Student Life",
    "Experience",
  ];

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newImages].slice(0, 5));
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!content.trim() && images.length === 0) return;

    const postData = {
      content,
      category,
      anonymous,
      images: images.map((image) => image.file),
    };

    console.log(postData);

    // Send postData to your backend
  };

  return (
    <div className="w-full rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-primarylight">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="Profile"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-primary">
              {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">

          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-semibold text-text">
              {anonymous
                ? "Anonymous Student"
                : user?.fullName || "Your Name"}
            </h3>

            <span className="rounded-full bg-primarylight px-2 py-0.5 text-[10px] font-medium text-primary">
              Student
            </span>
          </div>

          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-mutedtext">
            <Globe2 size={11} />
            Community
          </p>
        </div>
      </div>

      {/* Text Input */}
      <div className="mt-5">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your experience, question, advice, or thoughts..."
          rows={4}
          className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none transition placeholder:text-mutedtext focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      {/* Image Preview */}
      {images.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-xl border border-border"
            >
              <img
                src={image.preview}
                alt={`Upload ${index + 1}`}
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Divider */}
      <div className="my-4 h-px w-full bg-border" />

      {/* Options */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        {/* Left Options */}
        <div className="flex flex-wrap items-center gap-2">

          {/* Image Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={handleImageUpload}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={images.length >= 5}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-mutedtext transition hover:bg-primarylight hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ImagePlus size={16} />
            Add Photos
          </button>

          {/* Category */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCategories(!showCategories)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-mutedtext transition hover:bg-primarylight hover:text-primary"
            >
              <Sparkles size={15} />
              {category}
              <ChevronDown size={14} />
            </button>

            {showCategories && (
              <div className="absolute bottom-full left-0 z-20 mb-2 w-48 overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-lg">
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setCategory(item);
                      setShowCategories(false);
                    }}
                    className={`w-full rounded-lg px-3 py-2 text-left text-xs transition ${
                      category === item
                        ? "bg-primarylight font-medium text-primary"
                        : "text-text hover:bg-background"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Anonymous */}
          <button
            type="button"
            onClick={() => setAnonymous(!anonymous)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
              anonymous
                ? "bg-primarylight text-primary"
                : "text-mutedtext hover:bg-background"
            }`}
          >
            <ShieldCheck size={15} />
            {anonymous ? "Anonymous" : "Post as me"}
          </button>
        </div>

        {/* Submit */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!content.trim() && images.length === 0}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-primarydark disabled:cursor-not-allowed disabled:opacity-50"
        >
          Post
          <Send size={14} />
        </button>
      </div>

      {/* Moderation Notice */}
      <div className="mt-4 flex items-start gap-2 rounded-xl bg-primarylight/60 px-3 py-2.5">
        <ShieldCheck
          size={15}
          className="mt-0.5 shrink-0 text-primary"
        />

        <p className="text-[10px] leading-4 text-mutedtext">
          Your post may be reviewed by the Abrovia team before appearing
          publicly. Please keep discussions respectful and relevant to the
          student community.
        </p>
      </div>
    </div>
  );
};

export default CommunityPostComposer;

