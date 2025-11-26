// src/hooks/useSubmissions.js
import { useState, useEffect, useCallback } from 'react';
import {
  getSubmissions,
  createSubmission,
  updateSubmission,
  deleteSubmission,
  getSubmissionById,
} from '../api/api';

export function useSubmissions() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getSubmissions();
      // Backend returns { submissions: [], total: number, hasMore: boolean }
      const data = response?.submissions || (Array.isArray(response) ? response : []);
      setSubmissions(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load submissions');
      console.error('Error loading submissions:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (data) => {
    setLoading(true);
    setError(null);
    try {
      await createSubmission(data);
      await loadSubmissions();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to create submission';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadSubmissions]);

  const update = useCallback(async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      await updateSubmission(id, data);
      await loadSubmissions();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to update submission';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadSubmissions]);

  const remove = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deleteSubmission(id);
      await loadSubmissions();
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to delete submission';
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadSubmissions]);

  const getById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSubmissionById(id);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to get submission');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSubmissions();
  }, [loadSubmissions]);

  return {
    submissions,
    loading,
    error,
    loadSubmissions,
    create,
    update,
    remove,
    getById,
  };
}

