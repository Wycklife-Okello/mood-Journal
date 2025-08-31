// API Base URL
const API_BASE_URL = '/api';

// Chart instance
let moodChart = null;

// DOM Elements
const journalForm = document.getElementById('journalForm');
const journalEntry = document.getElementById('journalEntry');
const submitBtn = document.querySelector('.submit-btn');
const btnText = document.querySelector('.btn-text');
const btnLoader = document.querySelector('.btn-loader');
const analysisResult = document.getElementById('analysisResult');
const emotionIcon = document.getElementById('emotionIcon');
const emotionLabel = document.getElementById('emotionLabel');
const emotionScore = document.getElementById('emotionScore');
const recentEntries = document.getElementById('recentEntries');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadMoodTrends();
    loadRecentEntries();
    
    // Form submission
    journalForm.addEventListener('submit', handleFormSubmit);
});

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const content = journalEntry.value.trim();
    if (!content) {
        showError('Please write something in your journal entry.');
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/entries`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Show analysis result
        displayAnalysisResult(data.entry);
        
        // Clear form
        journalEntry.value = '';
        
        // Refresh data
        loadMoodTrends();
        loadRecentEntries();
        
    } catch (error) {
        console.error('Error submitting journal entry:', error);
        showError('Failed to analyze your mood. Please try again.');
    } finally {
        setLoadingState(false);
    }
}

// Set loading state
function setLoadingState(loading) {
    if (loading) {
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'flex';
        submitBtn.classList.add('loading');
    } else {
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        submitBtn.classList.remove('loading');
    }
}

// Display analysis result
function displayAnalysisResult(entry) {
    const emotion = entry.emotion_label || 'NEUTRAL';
    const score = entry.emotion_score || 0.5;
    
    // Set emotion icon
    const icons = {
        'POSITIVE': '😊',
        'NEGATIVE': '😔',
        'NEUTRAL': '😐'
    };
    
    emotionIcon.textContent = icons[emotion.toUpperCase()] || '😐';
    emotionLabel.textContent = emotion.charAt(0).toUpperCase() + emotion.slice(1).toLowerCase();
    emotionScore.textContent = `${Math.round(score * 100)}%`;
    
    // Show result with animation
    analysisResult.style.display = 'block';
    analysisResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Hide after 5 seconds
    setTimeout(() => {
        analysisResult.style.display = 'none';
    }, 5000);
}

// Load mood trends for chart
async function loadMoodTrends() {
    try {
        const response = await fetch(`${API_BASE_URL}/mood-trends`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayMoodChart(data.mood_trends);
        
    } catch (error) {
        console.error('Error loading mood trends:', error);
    }
}

// Display mood chart
function displayMoodChart(trends) {
    const ctx = document.getElementById('moodChart').getContext('2d');
    
    // Destroy existing chart
    if (moodChart) {
        moodChart.destroy();
    }
    
    // Prepare data
    const labels = trends.map(trend => {
        const date = new Date(trend.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    const scores = trends.map(trend => trend.emotion_score);
    const colors = trends.map(trend => {
        const emotion = trend.emotion_label?.toUpperCase();
        switch (emotion) {
            case 'POSITIVE': return '#4CAF50';
            case 'NEGATIVE': return '#F44336';
            default: return '#FF9800';
        }
    });
    
    // Create chart
    moodChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Mood Score',
                data: scores,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: colors,
                pointBorderColor: colors,
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        title: function(context) {
                            const index = context[0].dataIndex;
                            return trends[index]?.date || '';
                        },
                        label: function(context) {
                            const index = context.dataIndex;
                            const trend = trends[index];
                            return [
                                `Mood: ${trend?.emotion_label || 'Unknown'}`,
                                `Score: ${Math.round((trend?.emotion_score || 0) * 100)}%`,
                                `Entry: ${trend?.content_preview || ''}`
                            ];
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 1,
                    ticks: {
                        callback: function(value) {
                            return Math.round(value * 100) + '%';
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// Load recent entries
async function loadRecentEntries() {
    try {
        const response = await fetch(`${API_BASE_URL}/entries`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayRecentEntries(data.entries.slice(0, 6)); // Show last 6 entries
        
    } catch (error) {
        console.error('Error loading recent entries:', error);
        recentEntries.innerHTML = '<p>Failed to load recent entries.</p>';
    }
}

// Display recent entries
function displayRecentEntries(entries) {
    if (!entries || entries.length === 0) {
        recentEntries.innerHTML = '<p>No journal entries yet. Write your first entry above!</p>';
        return;
    }
    
    const entriesHTML = entries.map(entry => {
        const date = new Date(entry.created_at);
        const formattedDate = date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
        
        const emotion = entry.emotion_label || 'NEUTRAL';
        const score = entry.emotion_score || 0.5;
        const content = entry.content.length > 150 
            ? entry.content.substring(0, 150) + '...' 
            : entry.content;
        
        const emotionIcons = {
            'POSITIVE': '😊',
            'NEGATIVE': '😔',
            'NEUTRAL': '😐'
        };
        
        return `
            <div class="entry-card">
                <div class="entry-header">
                    <span class="entry-date">${formattedDate}</span>
                    <div class="entry-emotion">
                        <span>${emotionIcons[emotion.toUpperCase()] || '😐'}</span>
                        <span>${emotion.charAt(0).toUpperCase() + emotion.slice(1).toLowerCase()}</span>
                    </div>
                </div>
                <div class="entry-content">${content}</div>
                <div class="entry-score">Confidence: ${Math.round(score * 100)}%</div>
            </div>
        `;
    }).join('');
    
    recentEntries.innerHTML = entriesHTML;
}

// Show error message
function showError(message) {
    // Create error element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = `
        background: #ffebee;
        color: #c62828;
        padding: 15px;
        border-radius: 8px;
        margin: 10px 0;
        border-left: 4px solid #f44336;
        animation: slideIn 0.3s ease-out;
    `;
    errorDiv.textContent = message;
    
    // Insert after form
    journalForm.parentNode.insertBefore(errorDiv, journalForm.nextSibling);
    
    // Remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }, 5000);
}

// Utility function to format dates
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

