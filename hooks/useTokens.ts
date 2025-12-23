import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Token } from '@/types/token';
import { generateMockTokens } from '@/utils/mockData';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Hook to fetch all tokens
 */
export function useTokens() {
  return useQuery({
    queryKey: ['tokens'],
    queryFn: async (): Promise<Token[]> => {
      await delay(1000); // Simulate network delay
      return generateMockTokens(60);
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch a single token by ID
 */
export function useToken(tokenId: string | null) {
  return useQuery({
    queryKey: ['token', tokenId],
    queryFn: async (): Promise<Token | null> => {
      if (!tokenId) {
        throw new Error('Token ID is required');
      }
      await delay(500);
      // In a real app, fetch from API
      // For now, generate and find the token
      const tokens = generateMockTokens(60);
      const foundToken = tokens.find(t => t.id === tokenId);
      return foundToken || null;
    },
    enabled: !!tokenId,
  });
}

/**
 * Hook to refresh token data
 */
export function useRefreshTokens() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await delay(500);
      return generateMockTokens(60);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['tokens'], data);
    },
  });
}
