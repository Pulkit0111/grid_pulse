// GridPulse - Application Configuration

const CONFIG = {
    // Application Info
    APP_NAME: 'GridPulse',
    APP_VERSION: '1.0.0',
    
    // OpenAI API Configuration
    OPENAI_API_KEY: '', // Will be loaded from environment or user input
    OPENAI_MODEL: 'gpt-4o-mini',
    OPENAI_API_URL: 'https://api.openai.com/v1/chat/completions',
    
    // Map Configuration
    MAP_CENTER: {
        lat: 28.6139,  // Delhi coordinates (can be changed)
        lon: 77.2090
    },
    MAP_ZOOM: 11,
    
    // Status Colors
    COLORS: {
        normal: '#10b981',      // Green
        warning: '#f59e0b',      // Amber/Yellow
        critical: '#ef4444',    // Red
        info: '#3b82f6',        // Blue
        pending: '#6b7280',     // Gray
        inProgress: '#3b82f6',  // Blue
        resolved: '#10b981'     // Green
    },
    
    // Severity Levels
    SEVERITY: {
        'Critical': { priority: 1, color: '#ef4444', icon: '🔴' },
        'High': { priority: 2, color: '#f59e0b', icon: '🟠' },
        'Medium': { priority: 3, color: '#fbbf24', icon: '🟡' },
        'Low': { priority: 4, color: '#10b981', icon: '🟢' }
    },
    
    // Ticket Status
    TICKET_STATUS: {
        PENDING: 'Pending',
        IN_PROGRESS: 'In Progress',
        RESOLVED: 'Resolved'
    },
    
    // LocalStorage Keys
    STORAGE_KEYS: {
        TICKETS: 'gridpulse_tickets',
        STATS: 'gridpulse_stats',
        SETTINGS: 'gridpulse_settings'
    },
    
    // AI Agent Settings
    AGENT: {
        MAX_RETRIES: 3,
        TIMEOUT: 30000, // 30 seconds
        TEMPERATURE: 0.7,
        MAX_TOKENS: 1000
    },
    
    // Statistics
    STATS: {
        AI_RESPONSE_TIME_IMPROVEMENT: 0.4, // 40% faster with AI
        MANUAL_AVG_RESPONSE_TIME: 150, // minutes
        AI_AVG_RESPONSE_TIME: 90 // minutes
    }
};

// Initialize API key from environment or prompt user
function initializeConfig() {
    // Check if running in browser with environment variable
    if (typeof window !== 'undefined') {
        // API key should be set via environment variable or user input
        // For security, we'll prompt user to enter it in the UI
        const savedKey = localStorage.getItem('gridpulse_api_key');
        if (savedKey) {
            CONFIG.OPENAI_API_KEY = savedKey;
        }
    }
}

// Initialize on load
if (typeof window !== 'undefined') {
    initializeConfig();
}

