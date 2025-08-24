import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Crown, TrendingUp, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useResume } from '../../context/ResumeContext';
import { ROUTES } from '../../utils/constants';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { resumes, templates } = useResume();
  const navigate = useNavigate();

  const stats = [
    {
      name: 'My Resumes',
      value: resumes.length,
      icon: FileText,
      color: 'from-purple-600 to-blue-600',
    },
    {
      name: 'Templates Available',
      value: user?.subscription === 'premium' ? 15 : 5,
      icon: Crown,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      name: 'Profile Views',
      value: 247,
      icon: TrendingUp,
      color: 'from-green-500 to-teal-500',
    },
    {
      name: 'Applications',
      value: 12,
      icon: Users,
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const recentTemplates = templates.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-purple-100 text-lg">
              Ready to create your next amazing resume?
            </p>
          </div>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate(ROUTES.TEMPLATES)}
            className="bg-white text-purple-600 hover:bg-gray-100"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Resume
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="p-6">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-600">{stat.name}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Resumes */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Resumes</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(ROUTES.MY_RESUMES)}
            >
              View All
            </Button>
          </div>
          
          {resumes.length > 0 ? (
            <div className="space-y-4">
              {resumes.slice(0, 3).map((resume) => (
                <div
                  key={resume.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{resume.title}</p>
                      <p className="text-sm text-gray-500">
                        Updated {new Date(resume.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600">No resumes yet</p>
              <Button
                size="sm"
                className="mt-4"
                onClick={() => navigate(ROUTES.TEMPLATES)}
              >
                Create Your First Resume
              </Button>
            </div>
          )}
        </Card>

        {/* Popular Templates */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Popular Templates</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(ROUTES.TEMPLATES)}
            >
              View All
            </Button>
          </div>
          
          <div className="space-y-4">
            {recentTemplates.map((template) => (
              <div
                key={template.id}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => navigate(ROUTES.TEMPLATES)}
              >
                <img
                  src={template.previewImage}
                  alt={template.name}
                  className="w-16 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{template.name}</p>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {template.description}
                  </p>
                  <div className="flex items-center mt-2 space-x-2">
                    {template.category === 'premium' && (
                      <Crown className="w-4 h-4 text-yellow-500" />
                    )}
                    <span className="text-xs text-gray-500 capitalize">
                      {template.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Subscription Upsell */}
      {user?.subscription === 'free' && (
        <Card className="p-8 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  Unlock Premium Features
                </h3>
                <p className="text-gray-600">
                  Access 10+ premium templates, unlimited AI requests, and more!
                </p>
              </div>
            </div>
            <Button variant="secondary">
              Upgrade Now
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default DashboardPage;