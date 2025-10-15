
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> & { Title: React.FC<{children: React.ReactNode}>, Content: React.FC<{children: React.ReactNode}> } = ({ children, className = '' }) => {
  return (
    <div className={`bg-gray-800/50 border border-gray-700 rounded-lg shadow-lg ${className}`}>
      {children}
    </div>
  );
};

const Title: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <div className="p-4 border-b border-gray-700">
    <h3 className="text-lg font-semibold text-white">{children}</h3>
  </div>
);

const Content: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <div className="p-4">
    {children}
  </div>
);

Card.Title = Title;
Card.Content = Content;

export default Card;
