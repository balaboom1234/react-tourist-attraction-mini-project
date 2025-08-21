import { useState } from "react";
import "./AttractionCard.css";

const AttractionCard = ({ attraction, onTagClick }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  // Truncate description to 100 characters
  const truncateDescription = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  // Handle copy link to clipboard
  const handleCopyLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  // Handle tag click
  const handleTagClick = (tag) => {
    onTagClick(tag);
  };

  // Handle read more click
  const handleReadMore = (url) => {
    window.open(url, '_blank');
  };

  // Handle title click
  const handleTitleClick = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div className="attraction-card">
      <div className="attraction-image-container">
        <img 
          src={attraction.photos[0]} 
          alt={attraction.title}
          className="attraction-main-image"
        />
        <div className="attraction-small-images">
          {attraction.photos.slice(1, 4).map((photo, index) => (
            <img 
              key={index}
              src={photo} 
              alt={`${attraction.title} ${index + 2}`}
              className="attraction-small-image"
            />
          ))}
        </div>
      </div>
      
      <div className="attraction-content">
        <h2 
          className="attraction-title"
          onClick={() => handleTitleClick(attraction.url)}
        >
          {attraction.title}
        </h2>
        
        <p className="attraction-description">
          {truncateDescription(attraction.description)}
        </p>
        
        <div className="attraction-tags">
          <span className="tags-label">หมวด:</span>
          {attraction.tags.map((tag, index) => (
            <span 
              key={index}
              className="tag"
              onClick={() => handleTagClick(tag)}
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="attraction-actions">
          <button 
            className="read-more-btn"
            onClick={() => handleReadMore(attraction.url)}
          >
            อ่านต่อ
          </button>
          
          <button 
            className={`copy-link-btn ${copySuccess ? 'copied' : ''}`}
            onClick={() => handleCopyLink(attraction.url)}
            title="คัดลอกลิงก์"
          >
            {copySuccess ? '✓' : '🔗'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttractionCard;
