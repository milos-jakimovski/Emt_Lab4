import { useState, useEffect, useCallback } from 'react';
import type { Country, CountryRequest } from '../types';
import countryRepository from '../api/countryRepository';

export const useCountries = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await countryRepository.findAll();
      setCountries(data);
    } catch {
      setError('Грешка при вчитување на земјите.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const create = async (data: CountryRequest) => {
    await countryRepository.create(data);
    await fetchAll();
  };

  const update = async (id: number, data: CountryRequest) => {
    await countryRepository.update(id, data);
    await fetchAll();
  };

  const remove = async (id: number) => {
    await countryRepository.deleteById(id);
    await fetchAll();
  };

  return { countries, loading, error, refetch: fetchAll, create, update, remove };
};

export const useCountry = (id: number) => {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    countryRepository.findById(id)
      .then(setCountry)
      .catch(() => setError('Земјата не е пронајдена.'))
      .finally(() => setLoading(false));
  }, [id]);

  return { country, loading, error };
};
