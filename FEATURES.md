# Features Documentation

## Core Features

### 1. Token Categories
The application displays three categories of tokens:
- **New Pairs**: Recently launched tokens
- **Final Stretch**: Tokens nearing bonding curve completion (75-100%)
- **Migrated**: Tokens that have completed migration

### 2. Real-time Price Updates
- WebSocket mock service simulates live price updates
- Updates occur every 2-5 seconds randomly
- Smooth color transitions:
  - Green flash for price increase
  - Red flash for price decrease
  - 500ms transition duration
- Redux integration for global state management

### 3. Interactive Components

#### Tooltips
- Hover over market cap to see full value
- Hover over verified badge to see "Verified Token"
- Hover over timestamp to see full date/time
- Implemented using Radix UI Tooltip

#### Popovers
- Click contract address to open popover
- Shows full contract address
- Copy to clipboard functionality
- Social links (Twitter, Telegram, Website)
- Click outside to close
- Implemented using Radix UI Popover

#### Modals (Dialog)
- Click any token row to open details modal
- Shows comprehensive token information:
  - Logo and name
  - Current price with 24h change
  - Market cap, volume, liquidity
  - Number of holders
  - Chain information
  - Contract address with copy button
  - Social links
  - Bonding curve progress (for Final Stretch tokens)
- Smooth enter/exit animations
- Implemented using Radix UI Dialog

#### Sorting
- Click column headers to sort
- Toggle between ascending/descending
- Visual indicators (arrows)
- Sortable columns:
  - Token name
  - Price
  - Market cap
  - Volume 24h
  - Holders
  - Status
  - Age
- Maintains sort state in Redux

### 4. Filtering System
- Filter by token status:
  - All Tokens
  - New Pairs
  - Final Stretch
  - Migrated
- Active filter highlighted
- Real-time filter application
- Extensible for additional filters

### 5. Loading States

#### Skeleton Loaders
- Displayed during initial data fetch
- Matches table structure
- 10 rows with 8 columns
- Shimmer effect for visual feedback

#### Progressive Loading
- Data loads in background
- Smooth transition from skeleton to data
- No layout shifts (CLS optimization)

#### Error Boundaries
- Component-level error catching
- Graceful error messages
- "Try Again" functionality
- Prevents entire app crash

### 6. Performance Optimizations

#### Component Memoization
All components use `React.memo`:
- PriceDisplay
- TokenLogo
- Badge
- ProgressBar
- TokenRow
- TokenFilter
- TableSkeleton
- TokenDetailsModal
- TokenTable

#### Efficient Hooks
- `useMemo` for expensive computations:
  - Token filtering
  - Token sorting
  - Filter object creation
- `useCallback` for event handlers:
  - Sort handler
  - Token click handler
  - Modal close handler
  - Refresh handler

#### Redux Optimization
- Selective state updates
- Normalized state structure
- Efficient selectors

#### React Query
- Automatic caching
- Background refetching
- Stale-while-revalidate pattern
- 5-minute stale time
- 1-minute refetch interval

### 7. Responsive Design

#### Breakpoints
- 320px: Small mobile
- 375px: Mobile
- 768px: Tablet
- 1024px: Desktop
- 1920px+: Large desktop

#### Responsive Features
- Flexible table layout
- Horizontal scroll on small screens
- Adaptive font sizes
- Touch-friendly interactive elements
- Responsive modal sizes

### 8. Accessibility

#### Keyboard Navigation
- Tab through interactive elements
- Enter to activate buttons
- Escape to close modals/popovers
- Arrow keys in dropdowns

#### Screen Reader Support
- Semantic HTML
- ARIA labels
- Descriptive button text
- Alt text for images

#### Visual Accessibility
- Sufficient color contrast
- Focus indicators
- Clear hover states
- Readable font sizes

## Technical Implementation

### State Management Architecture

```
Redux Store
├── tokens: Token[]
├── filters: TokenFilters
├── sortConfig: TokenSortConfig
├── selectedToken: Token | null
├── isLoading: boolean
└── error: string | null
```

### Data Flow

1. **Initial Load**:
   - React Query fetches data
   - Updates Redux store
   - Displays skeleton during load
   - Transitions to data display

2. **Real-time Updates**:
   - WebSocket service connects
   - Sends price updates randomly
   - Redux updates specific token
   - Component re-renders with animation

3. **User Interactions**:
   - User clicks filter
   - Redux updates filter state
   - Table re-filters in real-time
   - Smooth transition

### Component Hierarchy

```
App
└── Providers (Redux + React Query)
    └── ErrorBoundary
        └── Home Page
            ├── TokenFilter
            └── TokenTable
                ├── TableHeader (sortable)
                ├── TableBody
                │   ├── TableSkeleton (loading)
                │   └── TokenRow[]
                │       ├── TokenLogo
                │       ├── PriceDisplay
                │       ├── Badge
                │       ├── ProgressBar
                │       └── Tooltip/Popover
                └── TokenDetailsModal
                    ├── PriceDisplay
                    ├── Badge
                    ├── ProgressBar
                    └── Social Links
```

## Future Enhancements

### Potential Features
- [ ] Advanced filtering (price range, volume, etc.)
- [ ] Search functionality
- [ ] Chart integration
- [ ] Favorites/Watchlist
- [ ] Dark/Light theme toggle
- [ ] Export to CSV
- [ ] Real API integration
- [ ] User authentication
- [ ] Token comparison
- [ ] Historical data
- [ ] Price alerts
- [ ] Mobile app version

### Performance Improvements
- [ ] Virtual scrolling for large datasets
- [ ] Service Worker for offline support
- [ ] Code splitting by route
- [ ] Image lazy loading
- [ ] WebSocket reconnection logic
- [ ] Optimistic UI updates
- [ ] Request debouncing
- [ ] Response caching

### Accessibility Enhancements
- [ ] High contrast mode
- [ ] Screen reader improvements
- [ ] Keyboard shortcuts
- [ ] Reduced motion support
- [ ] Internationalization (i18n)
- [ ] RTL language support
