// Main application logic
class HaikuApp {
    constructor() {
        this.supabase = null;
        this.currentHaiku = null;
        this.isSupabaseConfigured = false;
        this.initializeApp();
    }

    initializeApp() {
        // Initialize Supabase if configured
        if (SUPABASE_CONFIG.isConfigured && SUPABASE_CONFIG.url !== 'YOUR_SUPABASE_URL') {
            try {
                this.supabase = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
                this.isSupabaseConfigured = true;
                this.hideSetupNotice();
                console.log('✅ Supabase connected successfully');
            } catch (error) {
                console.warn('⚠️ Supabase connection failed, using local storage:', error);
                this.fallbackToLocalStorage();
            }
        } else {
            console.log('ℹ️ Using local storage (Supabase not configured)');
            this.fallbackToLocalStorage();
        }

        this.bindEvents();
        this.loadExistingHaikus();
    }

    hideSetupNotice() {
        const notice = document.getElementById('setup-notice');
        if (notice) notice.style.display = 'none';
    }

    fallbackToLocalStorage() {
        this.isSupabaseConfigured = false;
        // Update save button text to indicate local storage
        const saveBtn = document.getElementById('save-haiku-btn');
        if (saveBtn) saveBtn.textContent = 'Save Locally';
    }

    bindEvents() {
        // Form submission
        document.getElementById('haiku-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.generateHaiku();
        });

        // Load haikus button
        document.getElementById('load-haikus-btn').addEventListener('click', () => {
            this.loadExistingHaikus();
        });

        // Save haiku button (shown after generation)
        document.getElementById('save-haiku-btn').addEventListener('click', () => {
            this.saveCurrentHaiku();
        });

        // Setup notice dismiss
        window.hideSetupNotice = () => this.hideSetupNotice();

        // Focus on first input
        document.getElementById('theme').focus();
    }

    async generateHaiku() {
        const formData = new FormData(document.getElementById('haiku-form'));
        const data = {
            theme: formData.get('theme').trim(),
            mood: formData.get('mood'),
            natureElement: formData.get('natureElement')
        };

        if (!data.theme || !data.mood || !data.natureElement) {
            alert('Please fill in all fields');
            return;
        }

        this.showLoading();

        try {
            // Generate haiku using our rule-based generator
            const haiku = HaikuGenerator.generate(data.theme, data.mood, data.natureElement);
            const haikuText = HaikuGenerator.formatAsText(haiku);

            // Store current haiku data
            this.currentHaiku = {
                theme: data.theme,
                mood: data.mood,
                nature_element: data.natureElement,
                haiku_text: haikuText,
                created_at: new Date().toISOString()
            };

            this.displayHaiku(haikuText, data);

            // Auto-save if using Supabase, otherwise show save button
            if (this.isSupabaseConfigured) {
                await this.saveCurrentHaiku();
            } else {
                document.getElementById('save-haiku-btn').style.display = 'inline-block';
            }

            // Reset form
            document.getElementById('haiku-form').reset();
            document.getElementById('theme').focus();

        } catch (error) {
            console.error('Error generating haiku:', error);
            alert('Failed to generate haiku. Please try again.');
        } finally {
            this.hideLoading();
        }
    }

    displayHaiku(haikuText, metadata) {
        document.getElementById('haiku-text').textContent = haikuText;
        document.getElementById('haiku-meta').textContent =
            `Theme: ${metadata.theme} | Mood: ${metadata.mood} | Nature: ${metadata.natureElement}`;

        const display = document.getElementById('haiku-display');
        display.style.display = 'block';
        display.scrollIntoView({ behavior: 'smooth' });
    }

    async saveCurrentHaiku() {
        if (!this.currentHaiku) return;

        const saveBtn = document.getElementById('save-haiku-btn');
        const originalText = saveBtn.textContent;
        saveBtn.textContent = 'Saving...';
        saveBtn.disabled = true;

        try {
            if (this.isSupabaseConfigured) {
                // Save to Supabase
                const { error } = await this.supabase
                    .from(TABLE_NAME)
                    .insert([this.currentHaiku]);

                if (error) throw error;
                console.log('✅ Haiku saved to Supabase');
            } else {
                // Save to local storage
                this.saveToLocalStorage(this.currentHaiku);
                console.log('✅ Haiku saved locally');
            }

            saveBtn.style.display = 'none';
            await this.loadExistingHaikus(); // Refresh the collection

        } catch (error) {
            console.error('Error saving haiku:', error);
            alert('Failed to save haiku');
            saveBtn.textContent = originalText;
            saveBtn.disabled = false;
        }
    }

    saveToLocalStorage(haiku) {
        try {
            const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
            existing.unshift({...haiku, id: Date.now()}); // Add ID for local storage
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing.slice(0, 50))); // Keep last 50
        } catch (error) {
            console.error('Local storage error:', error);
            throw new Error('Failed to save locally');
        }
    }

    async loadExistingHaikus() {
        const loadBtn = document.getElementById('load-haikus-btn');
        const originalText = loadBtn.textContent;
        loadBtn.textContent = 'Loading...';
        loadBtn.disabled = true;

        try {
            let haikus = [];

            if (this.isSupabaseConfigured) {
                // Load from Supabase
                const { data, error } = await this.supabase
                    .from(TABLE_NAME)
                    .select('*')
                    .order('created_at', { ascending: false })
                    .limit(20);

                if (error) throw error;
                haikus = data || [];
            } else {
                // Load from local storage
                haikus = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
            }

            this.displayHaikusList(haikus);
            loadBtn.textContent = haikus.length > 0 ? 'Refresh Collection' : 'Load Collection';

        } catch (error) {
            console.error('Error loading haikus:', error);
            loadBtn.textContent = originalText;
        } finally {
            loadBtn.disabled = false;
        }
    }

    displayHaikusList(haikus) {
        const container = document.getElementById('haikus-list');

        if (haikus.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: #7f8c8d;">No haikus in your collection yet. Generate your first haiku!</p>';
            return;
        }

        container.innerHTML = haikus.map(haiku => `
            <div class="haiku-item">
                <div class="haiku-text">${haiku.haiku_text}</div>
                <div class="haiku-meta">
                    Theme: ${haiku.theme} | Mood: ${haiku.mood} | Nature: ${haiku.nature_element}<br>
                    Created: ${this.formatDate(haiku.created_at)}
                </div>
            </div>
        `).join('');
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    showLoading() {
        document.getElementById('loading').style.display = 'flex';
        document.querySelector('.generate-btn').disabled = true;
    }

    hideLoading() {
        document.getElementById('loading').style.display = 'none';
        document.querySelector('.generate-btn').disabled = false;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HaikuApp();
});