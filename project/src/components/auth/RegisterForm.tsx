import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, User, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { registerSchema } from '../../utils/validation';
import { validatePasswordStrength } from '../../utils/helpers';
import { ROUTES } from '../../utils/constants';
import Button from '../ui/Button';
import Input from '../ui/Input';

type RegisterFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const RegisterForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const password = watch('password', '');
  const passwordStrength = validatePasswordStrength(password);

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    const result = await registerUser(data.name, data.email, data.password);
    
    if (result.success) {
      navigate(ROUTES.DASHBOARD);
    } else {
      setError('root', { message: result.error });
    }
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-md space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Create account</h2>
        <p className="mt-2 text-gray-600">Start building your perfect resume</p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Input
          {...register('name')}
          type="text"
          label="Full name"
          placeholder="Enter your full name"
          leftIcon={<User />}
          error={errors.name?.message}
        />

        <Input
          {...register('email')}
          type="email"
          label="Email address"
          placeholder="Enter your email"
          leftIcon={<Mail />}
          error={errors.email?.message}
        />

        <div>
          <Input
            {...register('password')}
            type={showPassword ? 'text' : 'password'}
            label="Password"
            placeholder="Create a password"
            leftIcon={<Lock />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="focus:outline-none"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            }
            error={errors.password?.message}
          />
          
          {password && (
            <div className="mt-3 space-y-2">
              <div className="text-sm font-medium text-gray-700">Password requirements:</div>
              <div className="space-y-1">
                {[
                  { text: 'At least 8 characters', met: password.length >= 8 },
                  { text: 'One uppercase letter', met: /[A-Z]/.test(password) },
                  { text: 'One lowercase letter', met: /[a-z]/.test(password) },
                  { text: 'One number', met: /\d/.test(password) },
                  { text: 'One special character', met: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
                ].map((requirement, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    {requirement.met ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-gray-300" />
                    )}
                    <span className={requirement.met ? 'text-green-600' : 'text-gray-500'}>
                      {requirement.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <Input
          {...register('confirmPassword')}
          type={showConfirmPassword ? 'text' : 'password'}
          label="Confirm password"
          placeholder="Confirm your password"
          leftIcon={<Lock />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="focus:outline-none"
            >
              {showConfirmPassword ? <EyeOff /> : <Eye />}
            </button>
          }
          error={errors.confirmPassword?.message}
        />

        {errors.root && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-600 text-sm">{errors.root.message}</p>
          </div>
        )}

        <Button
          type="submit"
          loading={isLoading}
          className="w-full"
          size="lg"
          disabled={!passwordStrength.isValid}
        >
          Create Account
        </Button>

        <div className="text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link
              to={ROUTES.LOGIN}
              className="text-purple-600 hover:text-purple-700 font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;