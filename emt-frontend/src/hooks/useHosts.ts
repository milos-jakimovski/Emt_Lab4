import { useState, useEffect, useCallback } from 'react';
import type { Host, HostRequest } from '../types';
import hostRepository from '../api/hostRepository';

export const useHosts = () => {
  const [hosts, setHosts]     = useState<Host[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await hostRepository.findAll();
      setHosts(data);
    } catch {
      setError('Грешка при вчитување на домаќините.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const create = async (data: HostRequest) => {
    await hostRepository.create(data);
    await fetchAll();
  };

  const update = async (id: number, data: HostRequest) => {
    await hostRepository.update(id, data);
    await fetchAll();
  };

  const remove = async (id: number) => {
    await hostRepository.deleteById(id);
    await fetchAll();
  };

  return { hosts, loading, error, refetch: fetchAll, create, update, remove };
};

export const useHost = (id: number) => {
  const [host, setHost]       = useState<Host | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    hostRepository.findById(id)
      .then(setHost)
      .catch(() => setError('Домаќинот не е пронајден.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { host, loading, error };
};
