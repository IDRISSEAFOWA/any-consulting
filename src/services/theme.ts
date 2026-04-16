export class ThemeService {
  private currentTheme: 'light' | 'dark' = 'light';

  constructor() {
    this.loadSavedTheme();
  }

  private loadSavedTheme() {
    const savedTheme = localStorage.getItem('f2itech-theme');
    if (savedTheme === 'dark') {
      this.currentTheme = 'dark';
      document.body.classList.add('dark-mode');
      const themeToggle = document.getElementById('themeToggle');
      if (themeToggle) {
        themeToggle.classList.add('active');
      }
    } else {
      // Ensure light mode is properly set
      document.body.classList.remove('dark-mode');
      const themeToggle = document.getElementById('themeToggle');
      if (themeToggle) {
        themeToggle.classList.remove('active');
      }
    }
  }

  toggleTheme() {
    const themeToggle = document.getElementById('themeToggle');
    console.log('Current theme before toggle:', this.currentTheme);
    
    if (this.currentTheme === 'light') {
      this.currentTheme = 'dark';
      document.body.classList.add('dark-mode');
      themeToggle?.classList.add('active');
      console.log('Switched to dark mode');
    } else {
      this.currentTheme = 'light';
      document.body.classList.remove('dark-mode');
      themeToggle?.classList.remove('active');
      console.log('Switched to light mode');
    }
    
    localStorage.setItem('f2itech-theme', this.currentTheme);
    console.log('Theme saved to localStorage:', this.currentTheme);
  }

  getCurrentTheme(): 'light' | 'dark' {
    return this.currentTheme;
  }

  // Method to initialize theme after DOM is ready
  initializeTheme() {
    this.loadSavedTheme();
  }
}
