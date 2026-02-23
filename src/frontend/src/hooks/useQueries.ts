import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ContactSubmission } from '../backend';

export function useGetAllSubmissions() {
  const { actor, isFetching } = useActor();

  return useQuery<ContactSubmission[]>({
    queryKey: ['submissions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSubmissions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetSubmissionCount() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['submission-count'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getCount();
    },
    enabled: !!actor && !isFetching,
  });
}
