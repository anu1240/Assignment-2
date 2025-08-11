// Main JavaScript for Indian Art Forms Timeline
// Handles timeline rendering, interactions, and animations

class IndianArtTimeline {
    constructor() {
        this.currentPeriodIndex = 0;
        this.timelineData = timelineData;
        this.init();
    }

    init() {
        this.initializeAOS();
        this.renderTimeline();
        this.setupEventListeners();
        this.updateNavigation();
        this.observeTimelineItems();
    }

    initializeAOS() {
        // Initialize AOS (Animate On Scroll) library
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    renderTimeline() {
        const timelineContainer = document.getElementById('timeline');
        timelineContainer.innerHTML = '';

        this.timelineData.forEach((period, index) => {
            const timelineItem = this.createTimelineItem(period, index);
            timelineContainer.appendChild(timelineItem);
        });
    }

    createTimelineItem(period, index) {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.setAttribute('data-aos', index % 2 === 0 ? 'fade-right' : 'fade-left');
        timelineItem.setAttribute('data-aos-delay', (index * 100).toString());

        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-date">${period.date}</div>
                <h3 class="timeline-title">${period.title}</h3>
                <p class="timeline-description">${period.description}</p>
                <div class="artifact-grid">
                    ${this.createArtifactCards(period.artifacts)}
                </div>
            </div>
        `;

        return timelineItem;
    }

    createArtifactCards(artifacts) {
        return artifacts.map(artifact => `
            <div class="artifact-card" data-artifact-id="${artifact.id}">
                <div class="artifact-icon">
                    <i class="${artifact.icon}"></i>
                </div>
                <div class="artifact-name">${artifact.name}</div>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Navigation buttons
        document.getElementById('prevBtn').addEventListener('click', () => {
            this.navigateToPeriod(this.currentPeriodIndex - 1);
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            this.navigateToPeriod(this.currentPeriodIndex + 1);
        });

        // Artifact card clicks
        document.addEventListener('click', (e) => {
            if (e.target.closest('.artifact-card')) {
                const artifactCard = e.target.closest('.artifact-card');
                const artifactId = artifactCard.dataset.artifactId;
                this.showArtifactModal(artifactId);
            }
        });

        // Modal close
        document.getElementById('closeModal').addEventListener('click', () => {
            this.hideModal();
        });

        // Close modal on outside click
        document.getElementById('artifactModal').addEventListener('click', (e) => {
            if (e.target.id === 'artifactModal') {
                this.hideModal();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
            } else if (e.key === 'ArrowLeft') {
                this.navigateToPeriod(this.currentPeriodIndex - 1);
            } else if (e.key === 'ArrowRight') {
                this.navigateToPeriod(this.currentPeriodIndex + 1);
            }
        });

        // Smooth scrolling for timeline navigation
        document.addEventListener('click', (e) => {
            if (e.target.closest('.timeline-content')) {
                const timelineItem = e.target.closest('.timeline-item');
                const index = Array.from(timelineItem.parentNode.children).indexOf(timelineItem);
                this.navigateToPeriod(index);
            }
        });
    }

    navigateToPeriod(index) {
        if (index < 0 || index >= this.timelineData.length) {
            return;
        }

        this.currentPeriodIndex = index;
        this.updateNavigation();
        this.scrollToPeriod(index);
    }

    updateNavigation() {
        const currentPeriod = this.timelineData[this.currentPeriodIndex];
        document.getElementById('currentPeriod').textContent = currentPeriod.period;

        // Update button states
        document.getElementById('prevBtn').disabled = this.currentPeriodIndex === 0;
        document.getElementById('nextBtn').disabled = this.currentPeriodIndex === this.timelineData.length - 1;

        // Add visual feedback for current period
        document.querySelectorAll('.timeline-item').forEach((item, index) => {
            item.classList.toggle('active', index === this.currentPeriodIndex);
        });
    }

    scrollToPeriod(index) {
        const timelineItems = document.querySelectorAll('.timeline-item');
        const targetItem = timelineItems[index];
        
        if (targetItem) {
            targetItem.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }

    showArtifactModal(artifactId) {
        const artifact = this.findArtifact(artifactId);
        if (!artifact) return;

        // Populate modal content
        document.getElementById('modalImage').src = artifact.image;
        document.getElementById('modalImage').alt = artifact.name;
        document.getElementById('modalTitle').textContent = artifact.name;
        document.getElementById('modalPeriod').textContent = this.getPeriodName(artifactId);
        document.getElementById('modalDescription').textContent = artifact.description;
        
        // Create details HTML
        const detailsHTML = Object.entries(artifact.details)
            .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
            .join('');
        document.getElementById('modalDetails').innerHTML = detailsHTML;

        // Show modal with animation
        const modal = document.getElementById('artifactModal');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Add entrance animation
        setTimeout(() => {
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 10);
    }

    hideModal() {
        const modal = document.getElementById('artifactModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    findArtifact(artifactId) {
        for (const period of this.timelineData) {
            const artifact = period.artifacts.find(a => a.id === artifactId);
            if (artifact) return artifact;
        }
        return null;
    }

    getPeriodName(artifactId) {
        for (const period of this.timelineData) {
            const artifact = period.artifacts.find(a => a.id === artifactId);
            if (artifact) return period.period;
        }
        return '';
    }

    observeTimelineItems() {
        // Intersection Observer for timeline items
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        });

        document.querySelectorAll('.timeline-item').forEach(item => {
            observer.observe(item);
        });
    }

    // Utility methods
    addLoadingState() {
        const timelineContainer = document.getElementById('timeline');
        timelineContainer.innerHTML = `
            <div class="loading">
                <div class="spinner"></div>
            </div>
        `;
    }

    removeLoadingState() {
        // Loading state is automatically removed when timeline is rendered
    }

    // Search functionality (for future enhancement)
    searchArtifacts(query) {
        const results = [];
        this.timelineData.forEach(period => {
            period.artifacts.forEach(artifact => {
                if (artifact.name.toLowerCase().includes(query.toLowerCase()) ||
                    artifact.description.toLowerCase().includes(query.toLowerCase())) {
                    results.push({ ...artifact, period: period.period });
                }
            });
        });
        return results;
    }

    // Filter by period (for future enhancement)
    filterByPeriod(periodName) {
        return this.timelineData.find(period => period.period === periodName);
    }
}

// Initialize the timeline when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add some custom CSS for enhanced animations
    const style = document.createElement('style');
    style.textContent = `
        .timeline-item.active .timeline-content {
            border: 2px solid #667eea;
            box-shadow: 0 15px 35px rgba(102, 126, 234, 0.3);
        }
        
        .modal-content {
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }
        
        .artifact-card {
            position: relative;
            overflow: hidden;
        }
        
        .artifact-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
            transition: left 0.5s;
        }
        
        .artifact-card:hover::before {
            left: 100%;
        }
    `;
    document.head.appendChild(style);

    // Initialize the timeline
    const timeline = new IndianArtTimeline();

    // Add some interactive features
    console.log('Indian Art Forms Timeline initialized successfully!');
    console.log('Features:');
    console.log('- Interactive timeline with 6 major periods');
    console.log('- 18 clickable artifacts with detailed information');
    console.log('- Responsive design for all devices');
    console.log('- Smooth animations and transitions');
    console.log('- Keyboard navigation (Arrow keys, Escape)');
    console.log('- Touch-friendly interface');
});

// Add some additional utility functions
window.TimelineUtils = {
    // Get random artifact for showcase
    getRandomArtifact: function() {
        const allArtifacts = [];
        timelineData.forEach(period => {
            period.artifacts.forEach(artifact => {
                allArtifacts.push({ ...artifact, period: period.period });
            });
        });
        return allArtifacts[Math.floor(Math.random() * allArtifacts.length)];
    },

    // Get artifacts by material
    getArtifactsByMaterial: function(material) {
        const results = [];
        timelineData.forEach(period => {
            period.artifacts.forEach(artifact => {
                if (artifact.details.Material && 
                    artifact.details.Material.toLowerCase().includes(material.toLowerCase())) {
                    results.push({ ...artifact, period: period.period });
                }
            });
        });
        return results;
    },

    // Get timeline statistics
    getTimelineStats: function() {
        const totalArtifacts = timelineData.reduce((sum, period) => sum + period.artifacts.length, 0);
        const totalPeriods = timelineData.length;
        const timeSpan = `${timelineData[0].date.split(' ')[0]} - ${timelineData[timelineData.length - 1].date.split(' ')[2]}`;
        
        return {
            totalArtifacts,
            totalPeriods,
            timeSpan,
            periods: timelineData.map(p => p.period)
        };
    }
}; 