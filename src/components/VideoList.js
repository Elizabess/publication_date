import React from 'react';
import DateTimePretty from './DateTimePretty';

const VideoItem = ({ title, date }) => {
  return (
    <div className="video-item">
      <h3>{title}</h3>
      <p>Опубликовано: {date}</p>
    </div>
  );
};

const EnhancedVideoItem = DateTimePretty(VideoItem);

const VideoList = () => {
  const videos = [
    { id: 1, title: 'Первое видео', date: '2023-10-01T14:15:10' },
    { id: 2, title: 'Второе видео', date: '2023-10-02T10:00:00' },
    { id: 3, title: 'Третье видео', date: '2023-10-03T09:30:00' },
  ];

  return (
    <div className="video-list">
      {videos.map(video => (
        <EnhancedVideoItem key={video.id} title={video.title} date={video.date} />
      ))}
    </div>
  );
};

export default VideoList;
