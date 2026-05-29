import { ReactElement, useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Filter,
  Shield,
  Edit3,
  Eye,
  ChevronDown,
} from 'lucide-react';
import { getUsers, createUser, updateUser, deleteUser } from '../api/users.api';
import { getInitials } from '../utils/format';
import { User, UserRole } from '../types/user.types';
import { useDebounce } from '../hooks/useDebounce';
import { useUiStore } from '../store/ui.store';
import { useAuthStore } from '../store/auth.store';
import { Badge } from '../components/Badge/Badge';
import { Button } from '../components/Button/Button';
import { Modal } from '../components/Modal/Modal';
import { FormGroup } from '../components/FormGroup/FormGroup';
import { UserFormModal, UserFormData } from '../features/users/UserFormModal/UserFormModal';
import './UsersPage.css';

const UsersPage = (): ReactElement => {
  const queryClient = useQueryClient();
  const addToast = useUiStore((state) => state.addToast);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const debouncedSearch = useDebounce(searchTerm, 300);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });

  const userToDelete = useMemo(
    () => users.find((u) => u.id === deletingUserId),
    [users, deletingUserId],
  );

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      addToast(`User ${data.name} created successfully`, 'success');
      closeModal();
    },
    onError: () => {
      addToast('Failed to create user', 'error');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<User> }) => updateUser(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      addToast(`User ${data.name} updated successfully`, 'success');
      closeModal();
    },
    onError: () => {
      addToast('Failed to update user', 'error');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: (_, id) => {
      const deletedUser = users.find((u) => u.id === id);
      queryClient.invalidateQueries({ queryKey: ['users'] });
      addToast(`User ${deletedUser?.name || 'User'} deleted successfully`, 'success');
      setDeletingUserId(null);
      setDeleteConfirmation('');
    },
    onError: () => {
      addToast('Failed to delete user', 'error');
    },
  });

  const { user: currentUser } = useAuthStore();

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [users, debouncedSearch, roleFilter]);

  const openModal = (user?: User) => {
    if (user) {
      setEditingUser(user);
    } else {
      setEditingUser(null);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const onSubmit = (data: UserFormData) => {
    if (editingUser) {
      updateMutation.mutate({ id: editingUser.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="users-page">
      <header className="page-header users-header">
        <div className="users-header__text">
          <h1 className="page-title">Team Members</h1>
          <p className="page-subtitle">Manage your team and their permissions</p>
        </div>
        <Button onClick={() => openModal()} icon={Plus}>
          Add User
        </Button>
      </header>

      <div className="filter-bar">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search Users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-select-wrapper">
          <Filter size={14} className="filter-select-icon" />
          <select
            className="role-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as UserRole | 'all')}
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>
          <ChevronDown size={14} className="filter-select-arrow" />
        </div>
      </div>

      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="user-row">
                  <td>
                    <div className="user-cell">
                      <div className="skeleton skeleton-circle" />
                      <div className="user-info">
                        <div className="skeleton skeleton-text skeleton-text--w100" />
                        <div className="skeleton skeleton-text skeleton-text--w150" />
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-badge" />
                  </td>
                  <td>
                    <div className="skeleton skeleton-status" />
                  </td>
                  <td>
                    <div className="skeleton skeleton-text skeleton-text--w80" />
                  </td>
                  <td>
                    <div className="skeleton skeleton-text skeleton-text--w40" />
                  </td>
                </tr>
              ))
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id} className="user-row">
                  <td>
                    <div className="user-cell">
                      <div
                        className="avatar avatar--md user-avatar"
                        style={{ backgroundColor: user.avatarColor }}
                      >
                        {getInitials(user.name)}
                      </div>
                      <div className="user-info">
                        <span className="user-name">
                          {user.name}
                          {user.id === currentUser?.id && (
                            <span className="current-user-tag">(You)</span>
                          )}
                        </span>
                        <span className="user-email">{user.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Badge
                      variant={user.role}
                      icon={user.role === 'admin' ? Shield : user.role === 'editor' ? Edit3 : Eye}
                    >
                      {user.role}
                    </Badge>
                  </td>
                  <td>
                    <Badge variant={user.status === 'active' ? 'active' : 'inactive'} showDot>
                      {user.status}
                    </Badge>
                  </td>
                  <td>
                    <span className="joined-date">{formatDate(user.joinedAt)}</span>
                  </td>
                  <td className="actions-cell">
                    <div className="actions-wrapper">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openModal(user)}
                        icon={Pencil}
                        disabled={user.id === currentUser?.id}
                        title={
                          user.id === currentUser?.id
                            ? 'You cannot edit yourself from the team list'
                            : 'Edit user'
                        }
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="btn-delete-action"
                        onClick={() => {
                          setDeletingUserId(user.id);
                          setDeleteConfirmation('');
                        }}
                        icon={Trash2}
                        disabled={user.id === currentUser?.id}
                        title={
                          user.id === currentUser?.id ? 'You cannot delete yourself' : 'Delete user'
                        }
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>
                  <div className="empty-state">
                    <p>No team members found matching your search.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <UserFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        editingUser={editingUser}
        onSubmit={onSubmit}
        isSaving={isSaving}
      />

      <Modal
        isOpen={!!userToDelete}
        onClose={() => setDeletingUserId(null)}
        title="Remove Member"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setDeletingUserId(null)}
              className="hide-mobile"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              isLoading={deleteMutation.isPending}
              loadingText="Removing..."
              disabled={deleteConfirmation !== userToDelete?.name}
              onClick={() => userToDelete && deleteMutation.mutate(userToDelete.id)}
              icon={Trash2}
            >
              Remove Member
            </Button>
          </>
        }
      >
        {userToDelete && (
          <div className="delete-confirm-content">
            <div className="delete-warning">
              <p>
                This will permanently remove <strong>{userToDelete.name}</strong> from the
                workspace. They will lose all access immediately.
              </p>
            </div>
            <FormGroup
              label={`Type "${userToDelete.name}" to confirm`}
              className="delete-confirm-field"
            >
              <input
                type="text"
                placeholder="Confirmation name"
                value={deleteConfirmation}
                onChange={(e) => setDeleteConfirmation(e.target.value)}
              />
            </FormGroup>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default UsersPage;
