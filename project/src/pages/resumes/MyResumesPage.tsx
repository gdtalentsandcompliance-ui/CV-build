import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Edit, Download, Trash2, Copy, Eye } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { ROUTES } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const MyResumesPage: React.FC = () => {
  const { resumes, deleteResume } = useResume();
  const navigate = useNavigate();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (resumeId: string) => {
    setDeletingId(resumeId);
    // Add a small delay for better UX
    setTimeout(() => {
      deleteResume(resumeId);
      setDeletingId(null);
    }, 500);
  };

  const handleEdit = (resumeId: string) => {
    navigate(`${ROUTES.EDITOR}/${resumeId}`);
  };

  const handleDownload = (resumeId: string) => {
    // TODO: Implement PDF download
    console.log('Downloading resume:', resumeId);
  };

  const handleDuplicate = (resumeId: string) => {
    // TODO: Implement resume duplication
    console.log('Duplicating resume:', resumeId);
  };

  const handlePreview = (resumeId: string) => {
    // TODO: Implement resume preview
    console.log('Previewing resume:', resumeId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
          <p className="text-gray-600 mt-2">
            Manage and edit your resume collection
          </p>
        </div>
        <Button onClick={() => navigate(ROUTES.TEMPLATES)}>
          <Plus className="w-4 h-4 mr-2" />
          New Resume
        </Button>
      </div>

      {/* Resume Grid */}
      {resumes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <Card key={resume.id} className="group">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {resume.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Updated {formatDate(resume.updatedAt)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Template:</span>
                    <span className="font-medium text-gray-900">
                      Template {resume.templateId.split('-')[1]}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Completeness:</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-500 to-teal-500 h-2 rounded-full"
                          style={{ width: '75%' }}
                        ></div>
                      </div>
                      <span className="font-medium text-gray-900">75%</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex space-x-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => handleEdit(resume.id)}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handlePreview(resume.id)}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownload(resume.id)}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>

                {/* Secondary Actions */}
                <div className="mt-3 flex justify-between">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDuplicate(resume.id)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Duplicate
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(resume.id)}
                    disabled={deletingId === resume.id}
                    className="text-red-500 hover:text-red-700"
                  >
                    {deletingId === resume.id ? (
                      <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                    {deletingId === resume.id ? '' : 'Delete'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No resumes yet
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Create your first professional resume using our AI-powered templates and get started on your career journey.
          </p>
          <Button
            size="lg"
            onClick={() => navigate(ROUTES.TEMPLATES)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Your First Resume
          </Button>
        </Card>
      )}
    </div>
  );
};

export default MyResumesPage;