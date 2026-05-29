export const getInitials = (name: string | undefined | null): string => {
  if (!name) {
    return '??';
  }

  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) {
    return '??';
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase(); // Take first 2 letters if only name
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};
