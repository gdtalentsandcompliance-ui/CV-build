import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../../context/ResumeContext';
import { Template } from '../../types';
import { ROUTES } from '../../utils/constants';
import TemplateGrid from '../../components/templates/TemplateGrid';

const TemplatesPage: React.FC = () => {
  const { templates, setSelectedTemplate, createResume } = useResume();
  const navigate = useNavigate();
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);

  const handleSelectTemplate = (template: Template) => {
    const newResume = createResume(`Resume - ${template.name}`, template.id);
    setSelectedTemplate(template);
    navigate(`${ROUTES.EDITOR}/${newResume.id}`);
  };

  const handlePreviewTemplate = (template: Template) => {
    setPreviewTemplate(template);
    // TODO: Implement preview modal
  };

  return (
    <div>
      <TemplateGrid
        templates={templates}
        onSelectTemplate={handleSelectTemplate}
        onPreviewTemplate={handlePreviewTemplate}
      />
    </div>
  );
};

export default TemplatesPage;