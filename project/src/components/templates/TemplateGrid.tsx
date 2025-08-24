import React, { useState, useMemo } from 'react';
import { Search, Filter, Crown } from 'lucide-react';
import { Template } from '../../types';
import { useAuth } from '../../context/AuthContext';
import TemplateCard from './TemplateCard';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface TemplateGridProps {
  templates: Template[];
  onSelectTemplate: (template: Template) => void;
  onPreviewTemplate: (template: Template) => void;
}

type FilterType = 'all' | 'free' | 'premium';
type SortType = 'popularity' | 'name' | 'newest';

const TemplateGrid: React.FC<TemplateGridProps> = ({
  templates,
  onSelectTemplate,
  onPreviewTemplate,
}) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('popularity');

  const filteredAndSortedTemplates = useMemo(() => {
    let filtered = templates;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((template) =>
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply category filter
    if (filter !== 'all') {
      filtered = filtered.filter((template) => template.category === filter);
    }

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'popularity':
          return b.popularity - a.popularity;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return a.id.localeCompare(b.id); // Assuming newer templates have higher IDs
        default:
          return 0;
      }
    });

    return filtered;
  }, [templates, searchQuery, filter, sort]);

  const filterButtons: { key: FilterType; label: string; icon?: React.ReactNode }[] = [
    { key: 'all', label: 'All Templates' },
    { key: 'free', label: 'Free' },
    { key: 'premium', label: 'Premium', icon: <Crown className="w-4 h-4" /> },
  ];

  const sortOptions: { key: SortType; label: string }[] = [
    { key: 'popularity', label: 'Most Popular' },
    { key: 'name', label: 'Name' },
    { key: 'newest', label: 'Newest' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Resume Templates</h1>
          <p className="text-gray-600 mt-2">
            Choose from our collection of professional resume templates
          </p>
        </div>
        
        {user?.subscription !== 'premium' && (
          <Button variant="secondary">
            <Crown className="w-4 h-4 mr-2" />
            Upgrade to Premium
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search />}
          />
        </div>
        
        <div className="flex gap-2">
          {filterButtons.map((filterBtn) => (
            <Button
              key={filterBtn.key}
              variant={filter === filterBtn.key ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setFilter(filterBtn.key)}
            >
              {filterBtn.icon}
              {filterBtn.label}
            </Button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortType)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          {sortOptions.map((option) => (
            <option key={option.key} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Results Summary */}
      <div className="text-sm text-gray-600">
        Showing {filteredAndSortedTemplates.length} of {templates.length} templates
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAndSortedTemplates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={onSelectTemplate}
            onPreview={onPreviewTemplate}
          />
        ))}
      </div>

      {filteredAndSortedTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No templates found
          </h3>
          <p className="text-gray-600">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default TemplateGrid;