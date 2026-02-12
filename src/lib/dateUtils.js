export const useFormatDate = () => {
  const formatDate = (dateString, options = {}) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
      return '-';
    }
    const defaultOptions = {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      ...options,
    };
    return date.toLocaleDateString('en-US', defaultOptions);
  };
  return { formatDate };
};

