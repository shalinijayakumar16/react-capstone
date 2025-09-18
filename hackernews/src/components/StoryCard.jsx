// In StoryCard.js
export default function StoryCard({ story }) {
  return (
    <div className="story-card">
      <span className="story-card__badge">🔥</span>
      <a href={story.url} target="_blank" className="story-card__link">
        <div className="story-card__title">{story.title}</div>
      </a>
      <div className="story-card__info">
        {story.score} points • by {story.by}
      </div>
      <div className="story-card__meta">
        {new Date(story.time * 1000).toLocaleString()}
      </div>
    </div>
  );
}
