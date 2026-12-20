import { useState, useEffect } from 'react';
import { initialServices } from '../data/initialServices';
import { simulateServices } from '../utils/monitoringSimulator';
import { useSessionStorage } from './useSessionStorage';
import type { Service } from '../types/service';

export const refreshOptions = [
  1000, 3000, 5000, 10000, 30000
];

export function useMonitoring() {
  const [services, setServices] =
    useState<Service[]>(initialServices);

  const [isMonitoring, setIsMonitoring] =
    useState(true);

  const [refreshInterval, setRefreshInterval] =
    useSessionStorage<number>(
      'pulseops.refreshInterval',
      3000,
      value => {
        const interval = Number(value);

        return refreshOptions.includes(interval)
          ? interval
          : 3000;
      }
    );

  useEffect(() => {
    if (!isMonitoring) {
      return;
    }

    const interval = setInterval(() => {
      setServices(simulateServices(initialServices));
    }, refreshInterval);

    return () => clearInterval(interval);

  }, [isMonitoring, refreshInterval]);

  function toggleMonitoring() {
    setIsMonitoring(previous => !previous);
  }

  function refreshNow() {
    setServices(simulateServices(initialServices));
  }

  return {
    services,
    isMonitoring,
    toggleMonitoring,
    refreshNow,
    refreshInterval,
    setRefreshInterval
  };
}