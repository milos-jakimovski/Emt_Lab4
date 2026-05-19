import { useState, useEffect, useCallback } from 'react';
import type { Accommodation, AccommodationRequest } from '../types';
import accommodationRepository from '../api/accommodationRepository';

export const useAccommodations = () => {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading]               = useState(false);
  const [error, setError]                   = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await accommodationRepository.findAll();
      setAccommodations(data);
    } catch {
      setError('Грешка при вчитување на сместувањата.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const create = async (data: AccommodationRequest) => {
    await accommodationRepository.create(data);
    await fetchAll();
  };

  const update = async (id: number, data: AccommodationRequest) => {
    await accommodationRepository.update(id, data);
    await fetchAll();
  };

  const remove = async (id: number) => {
    await accommodationRepository.deleteById(id);
    await fetchAll();
  };

  const book = async (id: number) => {
    await accommodationRepository.book(id);
    await fetchAll();
  };

  return { accommodations, loading, error, refetch: fetchAll, create, update, remove, book };
};

export const useAccommodation = (id: number) => {
  const [accommodation, setAccommodation] = useState<Accommodation | null>(null);
  const [loading, setLoading]             = useState(false);
  const [error, setError]                 = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    accommodationRepository.findById(id)
      .then(setAccommodation)
      .catch(() => setError('Сместувањето не е пронајдено.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { accommodation, loading, error };
};
