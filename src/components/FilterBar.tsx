interface FilterBarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  currency: 'USD' | 'EUR';
  onCurrencyChange: (currency: 'USD' | 'EUR') => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  isDarkTheme: boolean;
  onThemeChange: (isDark: boolean) => void;
}

export const FilterBar = ({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  currency,
  onCurrencyChange,
  viewMode,
  onViewModeChange,
  isDarkTheme,
  onThemeChange
}: FilterBarProps) => {
  return (
    <div className="filter-bar">
      <div className="filter-section">
        <label>Category:</label>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label>Sort by:</label>
        <select 
          value={sortBy} 
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>

      <div className="filter-section">
        <label>Currency:</label>
        <div className="toggle-group">
          <button
            className={`toggle-btn ${currency === 'USD' ? 'active' : ''}`}
            onClick={() => onCurrencyChange('USD')}
          >
            USD
          </button>
          <button
            className={`toggle-btn ${currency === 'EUR' ? 'active' : ''}`}
            onClick={() => onCurrencyChange('EUR')}
          >
            EUR
          </button>
        </div>
      </div>

      <div className="filter-section">
        <label>View:</label>
        <div className="toggle-group">
          <button
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => onViewModeChange('grid')}
            title="Grid View"
          >
            ⊞
          </button>
          <button
            className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => onViewModeChange('list')}
            title="List View"
          >
            ☰
          </button>
        </div>
      </div>

      <div className="filter-section">
        <label>Theme:</label>
        <div className="toggle-group">
          <button
            className={`toggle-btn ${!isDarkTheme ? 'active' : ''}`}
            onClick={() => onThemeChange(false)}
            title="Light Theme"
          >
            ☀️
          </button>
          <button
            className={`toggle-btn ${isDarkTheme ? 'active' : ''}`}
            onClick={() => onThemeChange(true)}
            title="Dark Theme"
          >
            🌙
          </button>
        </div>
      </div>
    </div>
  );
};
