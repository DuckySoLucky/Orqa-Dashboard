import { ReactElement, useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useUiStore } from '../store/ui.store';
import { useAuthStore } from '../store/auth.store';
import { cn } from '../utils/cn';
import { getInitials } from '../utils/format';
import { emailValidation, nameValidation, passwordValidation } from '../utils/validation';
import { updateProfile, updatePassword, logoutUser, revokeOtherSessions } from '../api/auth.api';
import { Badge } from '../components/Badge/Badge';
import { Button } from '../components/Button/Button';
import { Modal } from '../components/Modal/Modal';
import { Card } from '../components/Card/Card';
import { FormGroup } from '../components/FormGroup/FormGroup';
import { Check, LogOut, Save, Trash2, ShieldAlert } from 'lucide-react';
import './SettingsPage.css';
import { UserRole } from '../types/user.types';

const profileSchema = z.object({
  name: nameValidation,
  email: emailValidation,
});

const passwordSchema = z
  .object({
    currentPassword: passwordValidation,
    newPassword: passwordValidation,
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: 'New password cannot be the same as current password',
    path: ['newPassword'],
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

const SettingsPage = (): ReactElement => {
  const { user, logout, updateUser } = useAuthStore();
  const addToast = useUiStore((state) => state.addToast);

  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  const [sessionsCount, setSessionsCount] = useState(3);
  const [revoking, setRevoking] = useState(false);
  const [revoked, setRevoked] = useState(false);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const lastLogin = localStorage.getItem('lastLogin') || 'Today at 9:42 AM';

  const {
    register: regProfile,
    handleSubmit: handleProfile,
    formState: { errors: profileErrors, isDirty: profileDirty },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const {
    register: regPassword,
    handleSubmit: handlePassword,
    reset: resetPassword,
    formState: { errors: passwordErrors, isDirty: passwordDirty },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const onProfileSubmit = async (data: ProfileFormData) => {
    setProfileSaving(true);
    try {
      const updatedUser = await updateProfile(data);
      updateUser(updatedUser);
      setProfileSaved(true);
      addToast('Profile updated successfully', 'success');
      setTimeout(() => setProfileSaved(false), 3000);
    } catch {
      addToast('Failed to update profile', 'error');
    } finally {
      setProfileSaving(false);
    }
  };

  const onPasswordSubmit = async () => {
    setPasswordSaving(true);
    try {
      await updatePassword();
      setPasswordSaved(true);
      resetPassword();
      addToast('Password changed successfully', 'success');
      setTimeout(() => setPasswordSaved(false), 3000);
    } catch {
      addToast('Failed to change password', 'error');
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logoutUser();
      logout();
    } catch {
      addToast('Logout failed', 'error');
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleRevoke = async () => {
    setRevoking(true);
    try {
      await revokeOtherSessions();
      setSessionsCount(1);
      setRevoked(true);
      addToast('All other sessions revoked', 'success');
      setTimeout(() => setRevoked(false), 3000);
    } catch {
      addToast('Failed to revoke sessions', 'error');
    } finally {
      setRevoking(false);
    }
  };

  const handleDeleteAccount = () => {
    addToast('Account deletion initiated', 'error');
    logout();
  };

  const initials = useMemo(() => getInitials(user?.name), [user?.name]);

  return (
    <div className="settings-page">
      <header className="page-header">
        <h1 className="page-title">Account Settings</h1>
        <p className="page-subtitle">Manage your profile, security, and account preferences.</p>
      </header>

      <Card title="Profile Information" className="settings-section">
        <div className="profile-header">
          <div
            className="avatar avatar--xl big-avatar"
            style={{
              backgroundColor: user?.avatarColor || 'var(--color-brand)',
            }}
          >
            {initials}
          </div>
          <div className="profile-info">
            <span className="profile-name">{user?.name}</span>
            <div className="profile-badge-row">
              <Badge variant={user?.role as UserRole}>{user?.role}</Badge>
            </div>
          </div>
        </div>

        <form onSubmit={handleProfile(onProfileSubmit)} className="settings-form">
          <div className="form-row">
            <FormGroup label="Full Name" required error={profileErrors.name?.message}>
              <input
                {...regProfile('name')}
                className={cn('form-input', profileErrors.name && 'form-input--error')}
                placeholder="Enter your full name"
              />
            </FormGroup>
            <FormGroup label="Email Address" required error={profileErrors.email?.message}>
              <input
                {...regProfile('email')}
                className={cn('form-input', profileErrors.email && 'form-input--error')}
                placeholder="name@company.com"
              />
            </FormGroup>
          </div>
          <div className="form-footer">
            <Button
              type="submit"
              isLoading={profileSaving}
              disabled={!profileDirty}
              leftIcon={<Save size={16} />}
            >
              Save Profile
            </Button>
            {profileSaved && (
              <span className="saved-check">
                <Check size={14} /> Saved
              </span>
            )}
          </div>
        </form>

        <hr className="settings-divider" />

        <form onSubmit={handlePassword(onPasswordSubmit)} className="settings-form">
          <div className="form-section-header">
            <h3 className="form-section-title">Change Password</h3>
          </div>

          <FormGroup label="Current Password" error={passwordErrors.currentPassword?.message}>
            <input
              type="password"
              {...regPassword('currentPassword')}
              className={cn('form-input', passwordErrors.currentPassword && 'form-input--error')}
              placeholder="••••••••"
            />
          </FormGroup>

          <div className="form-row">
            <FormGroup label="New Password" error={passwordErrors.newPassword?.message}>
              <input
                type="password"
                {...regPassword('newPassword')}
                className={cn('form-input', passwordErrors.newPassword && 'form-input--error')}
                placeholder="••••••••"
              />
            </FormGroup>
            <FormGroup label="Confirm New Password" error={passwordErrors.confirmPassword?.message}>
              <input
                type="password"
                {...regPassword('confirmPassword')}
                className={cn('form-input', passwordErrors.confirmPassword && 'form-input--error')}
                placeholder="••••••••"
              />
            </FormGroup>
          </div>
          <div className="form-footer">
            <Button
              type="submit"
              isLoading={passwordSaving}
              disabled={!passwordDirty}
              leftIcon={<Save size={16} />}
            >
              Update Password
            </Button>
            {passwordSaved && (
              <span className="saved-check">
                <Check size={14} /> Password Updated
              </span>
            )}
          </div>
        </form>
      </Card>

      <Card title="Security & Sessions" className="settings-section">
        <div className="session-info">
          <div className="session-details">
            <span className="session-label">Last login detected from Osijek, RH</span>
            <span className="session-value">{lastLogin}</span>
            <div className="active-count">
              <span className="active-dot" />
              {sessionsCount} active session{sessionsCount > 1 ? 's' : ''}
            </div>
          </div>
          <div className="session-actions">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleRevoke}
              isLoading={revoking}
              disabled={sessionsCount <= 1}
              title={
                sessionsCount <= 1
                  ? 'No other active sessions to revoke'
                  : 'Sign out from all other devices'
              }
            >
              Revoke all other sessions
            </Button>
            {revoked && <span className="revoked-msg">All other sessions revoked ✓</span>}
          </div>
        </div>
      </Card>

      <Card title="Danger Zone" className="settings-section settings-section--danger" danger>
        <div className="danger-row">
          <div className="danger-text">
            <span className="danger-title">Log out from your account</span>
            <span className="danger-desc">
              You'll need to enter your credentials to log back in.
            </span>
          </div>
          <Button
            variant="outline-danger"
            onClick={handleLogout}
            isLoading={isLoggingOut}
            leftIcon={<LogOut size={16} />}
          >
            Log out
          </Button>
        </div>

        <div className="danger-row danger-row--stack">
          <div className="danger-row__content">
            <div className="danger-text">
              <span className="danger-title">Delete this account</span>
              <span className="danger-desc">Once deleted, account data cannot be recovered.</span>
            </div>
            <Button variant="danger" onClick={() => setIsDeleting(true)}>
              Delete Account
            </Button>
          </div>
        </div>
      </Card>

      <Modal
        isOpen={isDeleting}
        onClose={() => setIsDeleting(false)}
        title="Permanently Delete Account"
        danger
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsDeleting(false)} className="hide-mobile">
              Cancel
            </Button>
            <Button
              variant="danger"
              disabled={deleteConfirmText !== 'DELETE'}
              onClick={handleDeleteAccount}
              leftIcon={<Trash2 size={16} />}
            >
              Permanently Delete
            </Button>
          </>
        }
      >
        <div className="delete-warning">
          <ShieldAlert size={20} />
          <p>
            This action is irreversible. You will lose access to all your data, workspaces, and
            active sessions.
          </p>
        </div>

        <FormGroup label="Type DELETE to confirm">
          <input
            className="form-input"
            placeholder="Type DELETE"
            value={deleteConfirmText}
            onChange={(e) => setDeleteConfirmText(e.target.value)}
          />
        </FormGroup>
      </Modal>
    </div>
  );
};

export default SettingsPage;
