
import React, { useEffect, useState } from "react";

const ContactForm = ({ onSubmit, existing }) => {
  const categories = [
    "men", "women", "kid", "couple", "family", "group",
    "others", "RakshaBandhan", "neon", "Friends", "Monsoon",
    "Birthday", "Tradition", "Sports", "God", "90's", "Art",
    "Cards", "Ganesh chaturthi", "Diwali", "Holi",
    "Janmashtami", "Mahashivratri", "Navratri",
    "Valentine's Day", "Christmas", "Sad", "Love",
    "Attitude", "Romantic", "Cars", "Bikes", "Marriage",
    "Baby Birthday", "Baby Boy", "Baby Girl",
  ];

  const [Category, setCategory] = useState([]);
  const [mediaType, setmediaType] = useState("");
  const [mediaUrl, setmediaUrl] = useState("");
  const [promptItems, setPromptItems] = useState([
    { title: "", text: "" },
  ]);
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
            : []
      );

      setmediaType(existing.mediaType || "");
      setmediaUrl(existing.mediaUrl || "");

      // New format with optional titles
      if (Array.isArray(existing.promptItems) && existing.promptItems.length) {
        setPromptItems(
          existing.promptItems.map((item) => ({
            title: item.title || "",
            text: item.text || "",
          }))
        );
      } else {
        // Old format compatibility
        const oldPrompts =
          Array.isArray(existing.prompts) && existing.prompts.length
            ? existing.prompts
            : [existing.Prompt, existing.Prompt2].filter(Boolean);

        setPromptItems(
          oldPrompts.length
            ? oldPrompts.map((text) => ({ title: "", text }))
            : [{ title: "", text: "" }]
        );
      }

      setdescription(existing.description || "");
      setAudioUrlsText((existing.audioUrls || []).join("\n"));
      setVideoUrlsText((existing.videoUrls || []).join("\n"));
    } else {
      setCategory([]);
      setmediaType("");
      setmediaUrl("");
      setPromptItems([{ title: "", text: "" }]);
      setdescription("");
      setAudioUrlsText("");
      setVideoUrlsText("");
    }
  }, [existing]);

  const handleCategoryChange = (category) => {
    setCategory((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category]
    );
  };

  const handlePromptChange = (index, field, value) => {
    setPromptItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addPrompt = () => {
    setPromptItems((prev) => [
      ...prev,
      { title: "", text: "" },
    ]);
  };

  const removePrompt = (index) => {
    setPromptItems((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Category.length === 0) {
      alert("Select at least one category");
      return;
    }

    const validPromptItems = promptItems
      .filter((item) => item.text.trim())
      .map((item) => ({
        title: item.title.trim(),
        text: item.text,
      }));

    if (validPromptItems.length === 0) {
      alert("Enter at least one prompt");
      return;
    }

    onSubmit({
      Category,
      mediaType,
      mediaUrl,

      // New format: title is optional
      promptItems: validPromptItems,

      // Old format compatibility
      prompts: validPromptItems.map((item) => item.text),
      Prompt: validPromptItems[0]?.text || "",
      Prompt2: validPromptItems[1]?.text || "",

      description,

      audioUrls: audioUrlsText
        .split("\n")
        .map((url) => url.trim())
        .filter(Boolean),

      videoUrls: videoUrlsText
        .split("\n")
        .map((url) => url.trim())
        .filter(Boolean),
    });

    setCategory([]);
    setmediaType("");
    setmediaUrl("");
    setPromptItems([{ title: "", text: "" }]);
    setdescription("");
    setAudioUrlsText("");
    setVideoUrlsText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 15 }}>
        <h4>Select Categories</h4>

        {categories.map((cat) => (
          <label
            key={cat}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              marginRight: 15,
              marginBottom: 10,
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
        <option value="image">image</option>
        <option value="video">video</option>
      </select>

      <br />
      <br />

      <input
        type="text"
        value={mediaUrl}
        placeholder="Enter Media URL"
        required
        onChange={(e) => setmediaUrl(e.target.value)}
      />

      <br />
      <br />

      {/* Multiple Prompts with Optional Titles */}
      <div style={{ marginBottom: 20 }}>
        <h4>Prompts for this post</h4>

        {promptItems.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: 10,
              padding: 12,
              marginBottom: 15,
            }}
          >
            <h4>Prompt {index + 1}</h4>

            <input
              type="text"
              value={item.title}
              placeholder="Enter Title (Optional)"
              onChange={(e) =>
                handlePromptChange(index, "title", e.target.value)
              }
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 10,
                boxSizing: "border-box",
              }}
            />

            <textarea
              value={item.text}
              placeholder="Enter Prompt Text..."
              required={index === 0}
              rows={5}
              onChange={(e) =>
                handlePromptChange(index, "text", e.target.value)
              }
              style={{
                width: "100%",
                padding: 10,
                boxSizing: "border-box",
              }}
            />

            {promptItems.length > 1 && (
              <button
                type="button"
                onClick={() => removePrompt(index)}
                style={{ marginTop: 8 }}
              >
                Remove Prompt
              </button>
            )}
          </div>
        ))}

        <button type="button" onClick={addPrompt}>
          + Add Prompt
        </button>
      </div>

      {/* Description */}
      <h4>Description</h4>

      <textarea
        value={description}
        placeholder="Enter Description..."
        rows={5}
        onChange={(e) => setdescription(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          boxSizing: "border-box",
          whiteSpace: "pre-wrap",
        }}
      />

      <br />
      <br />

      {/* Audio Links */}
      <h4>Audio links (one URL per line)</h4>

      <textarea
        value={audioUrlsText}
        placeholder="Enter audio URLs, one per line"
        rows={4}
        onChange={(e) => setAudioUrlsText(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          boxSizing: "border-box",
        }}
      />

      <br />
      <br />

      {/* Video Links */}
      <h4>Video links (one URL per line)</h4>

      <textarea
        value={videoUrlsText}
        placeholder="Enter video URLs, one per line"
        rows={4}
        onChange={(e) => setVideoUrlsText(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          boxSizing: "border-box",
        }}
      />

      <br />
      <br />

      <button type="submit">
        {existing ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default ContactForm;
