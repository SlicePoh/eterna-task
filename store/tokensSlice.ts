import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Token, TokenFilters, TokenSortConfig, PriceUpdate } from '@/types/token';

interface TokensState {
  tokens: Token[];
  filters: TokenFilters;
  sortConfig: TokenSortConfig;
  selectedToken: Token | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: TokensState = {
  tokens: [],
  filters: {},
  sortConfig: {
    field: 'createdAt',
    direction: 'desc',
  },
  selectedToken: null,
  isLoading: false,
  error: null,
};

const tokensSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    updateTokenPrice: (state, action: PayloadAction<PriceUpdate>) => {
      const token = state.tokens.find((t) => t.id === action.payload.tokenId);
      if (token) {
        token.price = action.payload.price;
        token.priceChange24h = action.payload.priceChange24h;
        token.priceChangeDirection = action.payload.priceChangeDirection;
      }
    },
    setFilters: (state, action: PayloadAction<TokenFilters>) => {
      state.filters = action.payload;
    },
    setSortConfig: (state, action: PayloadAction<TokenSortConfig>) => {
      state.sortConfig = action.payload;
    },
    setSelectedToken: (state, action: PayloadAction<Token | null>) => {
      state.selectedToken = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    addToken: (state, action: PayloadAction<Token>) => {
      state.tokens.unshift(action.payload);
    },
  },
});

export const {
  setTokens,
  updateTokenPrice,
  setFilters,
  setSortConfig,
  setSelectedToken,
  setLoading,
  setError,
  addToken,
} = tokensSlice.actions;

export default tokensSlice.reducer;
