import * as Yup from 'yup';
import { TicketStatus } from '../types';

export const loginValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const registerValidationSchema = Yup.object().shape({
  name: Yup.string().trim().required('Full Name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
  phone: Yup.string().optional(),
});

export const createTicketValidationSchema = Yup.object().shape({
  title: Yup.string()
    .trim()
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title cannot exceed 100 characters')
    .required('Title is required'),
  description: Yup.string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .required('Description is required'),
  department: Yup.string().required('Department is required'),
  category: Yup.string().required('Category is required'),
  priority: Yup.string().required('Priority is required'),
});

export const updateTicketStatusValidationSchema = Yup.object().shape({
  status: Yup.mixed<TicketStatus>()
    .oneOf(Object.values(TicketStatus), 'Invalid status')
    .required('Status is required'),
  resolutionNotes: Yup.string().when('status', {
    is: (status: TicketStatus) => status === TicketStatus.RESOLVED,
    then: (schema) => schema.required('Resolution notes are required when resolving a ticket'),
    otherwise: (schema) => schema.optional(),
  }),
});

export const commentValidationSchema = Yup.object().shape({
  comment: Yup.string()
    .trim()
    .min(2, 'Comment must not be empty')
    .required('Comment text is required'),
  isInternalNote: Yup.boolean().optional(),
});

export const changePasswordValidationSchema = Yup.object().shape({
  currentPassword: Yup.string().required('Current password is required'),
  newPassword: Yup.string()
    .min(6, 'New password must be at least 6 characters')
    .required('New password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords must match')
    .required('Confirm new password is required'),
});
