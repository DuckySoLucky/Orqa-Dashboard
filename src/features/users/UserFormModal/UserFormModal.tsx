import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Shield, Edit3, Eye, User as UserIcon, Mail, UserCheck, ChevronDown } from 'lucide-react';
import { User } from '../../../types/user.types';
import { emailValidation, nameValidation } from '../../../utils/validation';
import { Button } from '../../../components/Button/Button';
import { Modal } from '../../../components/Modal/Modal';
import { FormGroup } from '../../../components/FormGroup/FormGroup';
import './UserFormModal.css';

const userSchema = z.object({
  name: nameValidation,
  email: emailValidation,
  role: z.enum(['admin', 'editor', 'viewer']),
  status: z.enum(['active', 'inactive']),
});

export type UserFormData = z.infer<typeof userSchema>;

interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingUser: User | null;
  onSubmit: (data: UserFormData) => void;
  isSaving: boolean;
}

export const UserFormModal = ({
  isOpen,
  onClose,
  editingUser,
  onSubmit,
  isSaving,
}: UserFormModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: '',
      email: '',
      role: 'viewer',
      status: 'active',
    },
  });

  useEffect(() => {
    if (editingUser) {
      reset({
        name: editingUser.name,
        email: editingUser.email,
        role: editingUser.role,
        status: editingUser.status,
      });
    } else {
      reset({
        name: '',
        email: '',
        role: 'viewer',
        status: 'active',
      });
    }
  }, [editingUser, reset, isOpen]);

  const selectedRole = watch('role');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingUser ? 'Edit User' : 'Add New User'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSaving} className="hide-mobile">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit(onSubmit)}
            isLoading={isSaving}
            disabled={!isDirty || isSaving}
          >
            {editingUser ? 'Update User' : 'Create User'}
          </Button>
        </>
      }
    >
      <form className="user-form" onSubmit={handleSubmit(onSubmit)}>
        <FormGroup label="Full Name" error={errors.name?.message} required>
          <div className="modal-input-wrapper">
            <UserIcon size={16} className="modal-input-icon" />
            <input {...register('name')} placeholder="e.g. John Doe" disabled={isSaving} />
          </div>
        </FormGroup>

        <FormGroup label="Email Address" error={errors.email?.message} required>
          <div className="modal-input-wrapper">
            <Mail size={16} className="modal-input-icon" />
            <input
              {...register('email')}
              type="email"
              placeholder="john@example.com"
              disabled={isSaving}
            />
          </div>
        </FormGroup>

        <div className="form-row">
          <FormGroup label="Role" error={errors.role?.message} required>
            <div className="modal-input-wrapper modal-select-wrapper">
              {selectedRole === 'admin' ? (
                <Shield size={16} className="modal-input-icon" />
              ) : selectedRole === 'editor' ? (
                <Edit3 size={16} className="modal-input-icon" />
              ) : (
                <Eye size={16} className="modal-input-icon" />
              )}
              <select {...register('role')} disabled={isSaving}>
                <option value="admin">Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
              </select>
              <ChevronDown size={14} className="modal-select-arrow" />
            </div>
          </FormGroup>

          <FormGroup label="Status" error={errors.status?.message} required>
            <div className="modal-input-wrapper modal-select-wrapper">
              <UserCheck size={16} className="modal-input-icon" />
              <select {...register('status')} disabled={isSaving}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <ChevronDown size={14} className="modal-select-arrow" />
            </div>
          </FormGroup>
        </div>
      </form>
    </Modal>
  );
};
