import React, { useEffect, useState } from "react";

const ContactForm = ({ onSubmit, existing }) => {
  const categories = [
    "men",
    "women",
    "kid",
    "couple",
    "family",
    "group",
    "others",
    "RakshaBandhan",
    "neon",
    "Friends",
    "Monsoon",
    "Birthday",
    "Tradition",
    "Sports",
    "God",
    "90's",
    "Art",
    "Cards",
    "Ganesh chaturthi",
    "Diwali",
    "Holi",
    "Janmashtami",
    "Mahashivratri",
    "Navratri",
    "Valentine's Day",
    "Christmas",
    "Sad",
    "Love",
    "Attitude",
    "Romantic",
    "Cars",
    "Bikes",
    "Marriage",
    "Baby Birthday",
    "Baby Boy",
    "Baby Girl",
  ];

  const mediaTypeCategories = ["image", "video"];

  const [Category, setCategory] = useState([]);
  const [mediaType, setmediaType] = useState("");
  const [mediaUrl, setmediaUrl] = useState("");
  const [Prompt, setPrompt] = useState("");
  const [Prompt2, setPrompt2] = useState("");
  const [description, setdescription] = useState("");
  const [audioUrlsText, setAudioUrlsText] = useState("");
  const [videoUrlsText, setVideoUrlsText] = useState("");

  useEffect(() => {
    if (existing) {
      setCategory(
        Array.isArray(existing.Category)
          ? existing.Category
          : existing.Category
            ? [existing.Category]
            : [],
      );

      setmediaType(existing.mediaType || "");
      setmediaUrl(existing.mediaUrl || "");
      setPrompt(existing.Prompt || "");
      setPrompt2(existing.Prompt2 || "");
      setdescription(existing.description || "");
      setAudioUrlsText((existing.audioUrls || []).join("\n"));
      setVideoUrlsText((existing.videoUrls || []).join("\n"));
    }
  }, [existing]);

  const handleCategoryChange = (category) => {
    if (Category.includes(category)) {
      setCategory(Category.filter((cat) => cat !== category));
    } else {
      setCategory([...Category, category]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Category.length === 0) {
      alert("Select at least one category");
      return;
    }

    onSubmit({
      Category,
      mediaType,
      mediaUrl,
      Prompt,
      Prompt2,
      description,
      audioUrls: audioUrlsText.split("\n").map((url) => url.trim()).filter(Boolean),
      videoUrls: videoUrlsText.split("\n").map((url) => url.trim()).filter(Boolean),
    });

    setCategory([]);
    setmediaType("");
    setmediaUrl("");
    setPrompt("");
    setPrompt2("");
    setdescription("");
    setAudioUrlsText("");
    setVideoUrlsText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "15px" }}>
        <h4>Select Categories</h4>

        {categories.map((cat) => (
          <label
            key={cat}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              marginRight: "15px",
              marginBottom: "10px",
            }}
          >
            <input
              type="checkbox"
              checked={Category.includes(cat)}
              onChange={() => handleCategoryChange(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      <select
        value={mediaType}
        required
        onChange={(e) => setmediaType(e.target.value)}
      >
        <option value="">Select Media Type</option>

        {mediaTypeCategories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <br />
      <br />

      <input
        type="text"
        value={mediaUrl}
        placeholder="Enter URL"
        required
        onChange={(e) => setmediaUrl(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        value={Prompt}
        placeholder="Enter Prompt..."
        required
        onChange={(e) => setPrompt(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        value={Prompt2}
        placeholder="Enter Prompt 2..."
        onChange={(e) => setPrompt2(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        value={description}
        placeholder="Enter Description..."
        onChange={(e) => setdescription(e.target.value)}
      />

      <br />
      <br />
      <h4>Audio links for this post (one URL per line)</h4>
      <textarea
        value={audioUrlsText}
        placeholder="https://example.com/audio-1.mp3\nhttps://example.com/audio-2.mp3"
        rows={4}
        onChange={(e) => setAudioUrlsText(e.target.value)}
        style={{ width: "100%", padding: 10, boxSizing: "border-box" }}
      />

      <h4>Video links for this post (one URL per line)</h4>
      <textarea
        value={videoUrlsText}
        placeholder="https://example.com/video-1.mp4\nhttps://example.com/video-2.mp4"
        rows={4}
        onChange={(e) => setVideoUrlsText(e.target.value)}
        style={{ width: "100%", padding: 10, boxSizing: "border-box" }}
      />

      <br />

      <button type="submit">{existing ? "Update" : "Add"}</button>
    </form>
  );
};

export default ContactForm;
