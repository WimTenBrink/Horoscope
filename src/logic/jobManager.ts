import { useState, useCallback, useEffect, useRef } from 'react';
import { Job, JobPriority, JobStatus } from '../types';

export function useJobManager() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const runningCountRef = useRef(0);
  const MAX_CONCURRENT = 5;

  const addJob = useCallback((name: string, priority: JobPriority, inputData?: any) => {
    const newJob: Job = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      priority,
      status: JobStatus.PENDING,
      timestamp: Date.now(),
      inputData,
    };
    setJobs(prev => [...prev, newJob]);
    return newJob.id;
  }, []);

  const updateJob = useCallback((id: string, updates: Partial<Job>) => {
    setJobs(prev => prev.map(job => job.id === id ? { ...job, ...updates } : job));
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs(prev => prev.filter(job => {
      if (job.id === id && job.status === JobStatus.RUNNING) return true; // Cannot delete running
      return job.id !== id;
    }));
  }, []);

  const deleteAllByType = useCallback((status: JobStatus) => {
    setJobs(prev => prev.filter(job => job.status !== status || job.status === JobStatus.RUNNING));
  }, []);

  const retryJob = useCallback((id: string) => {
    setJobs(prev => prev.map(job => 
      (job.id === id && job.status === JobStatus.FAILED) 
        ? { ...job, status: JobStatus.PENDING, error: undefined } 
        : job
    ));
  }, []);

  const retryAllFailed = useCallback(() => {
    setJobs(prev => prev.map(job => 
      job.status === JobStatus.FAILED 
        ? { ...job, status: JobStatus.PENDING, error: undefined } 
        : job
    ));
  }, []);

  const speedUpJob = useCallback((id: string) => {
    setJobs(prev => prev.map(job => {
      if (job.id === id && job.status === JobStatus.PENDING) {
        const nextPriority = job.priority === JobPriority.LOW ? JobPriority.NORMAL : JobPriority.HIGH;
        return { ...job, priority: nextPriority };
      }
      return job;
    }));
  }, []);

  // Scheduler logic
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setJobs(currentJobs => {
        const running = currentJobs.filter(j => j.status === JobStatus.RUNNING).length;
        if (running >= MAX_CONCURRENT) return currentJobs;

        const pending = currentJobs
          .filter(j => j.status === JobStatus.PENDING)
          .sort((a, b) => {
            const prioMap = { [JobPriority.HIGH]: 3, [JobPriority.NORMAL]: 2, [JobPriority.LOW]: 1 };
            if (prioMap[a.priority] !== prioMap[b.priority]) {
              return prioMap[b.priority] - prioMap[a.priority];
            }
            return a.timestamp - b.timestamp;
          });

        if (pending.length === 0) return currentJobs;

        const nextJob = pending[0];
        // We simulate start - in a real app, the component that "owns" the task would watch this
        // or we'd call a registered worker. For this app, we'll mark it running.
        return currentJobs.map(j => j.id === nextJob.id ? { ...j, status: JobStatus.RUNNING } : j);
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return {
    jobs,
    isPaused,
    setIsPaused,
    addJob,
    updateJob,
    deleteJob,
    deleteAllByType,
    retryJob,
    retryAllFailed,
    speedUpJob,
  };
}
