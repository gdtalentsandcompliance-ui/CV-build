import React from 'react';
import { Crown, Eye, Star } from 'lucide-react';
import { Template } from '../../types';
import { useAuth } from '../../context/AuthContext';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface TemplateCardProps {
  template: Template;
  onSelect: (template: Template) => void;
  onPreview: (template: Template) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  onSelect,
  onPreview,
}) => {
  const { user } = useAuth();
  const canAccess = template.category === 'free' || user?.subscription === 'premium';

  return (
    <Card hover className="group overflow-hidden">
      <div className="relative">
        <div className="aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={template.previewImage}
            alt={template.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-x-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onPreview(template)}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            {canAccess && (
              <Button
                size="sm"
                onClick={() => onSelect(template)}
              >
                Use Template
              </Button>
            )}
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          {template.category === 'premium' && (
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-lg text-xs font-medium flex items-center space-x-1">
              <Crown className="w-3 h-3" />
              <span>Premium</span>
            </div>
          )}
          {template.category === 'additional' && (
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-lg text-xs font-medium">
              ${template.price}
            </div>
          )}
        </div>

        {/* Popularity Badge */}
        <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg text-xs flex items-center space-x-1">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span>{template.popularity}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 mb-2">
          {template.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {template.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {template.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {!canAccess && (
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">
              Premium template - Upgrade to access
            </p>
            <Button size="sm" variant="outline" className="w-full">
              <Crown className="w-4 h-4 mr-2" />
              Upgrade to Premium
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default TemplateCard;