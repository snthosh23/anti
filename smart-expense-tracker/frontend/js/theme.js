// Theme Manager
const ThemeManager = {
  init() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  },
  
  toggle() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Dispatch event so other components can react (like updating Chart options)
    window.dispatchEvent(new Event('themeChanged'));
    return newTheme;
  },
  
  getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
  }
};

// Execute immediately on script load to eliminate style flash during parsing
ThemeManager.init();
