// GridPulse - Main Application Logic

class GridPulseApp {
    constructor() {
        this.tickets = [];
        this.stats = {
            totalTickets: 0,
            resolvedTickets: 0,
            totalResolutionTime: 0,
            aiAssistedTickets: 0
        };
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.populateZoneSelect();
        this.updateUI();
        this.startClock();
        this.checkApiKey();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Form submission
        document.getElementById('faultReportForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFaultReport();
        });

        // API key save
        document.getElementById('saveApiKey')?.addEventListener('click', () => {
            this.saveApiKey();
        });

        // Close diagnostic modal
        document.getElementById('closeDiagnostic')?.addEventListener('click', () => {
            this.closeDiagnosticModal();
        });

        // Filter tickets
        document.getElementById('filterStatus')?.addEventListener('change', (e) => {
            this.filterTickets(e.target.value);
        });

        // Listen for messages from map iframe
        window.addEventListener('message', (event) => {
            if (event.data.type === 'ZONE_CLICK') {
                this.handleZoneClick(event.data.zoneId);
            }
        });

        // Close modal on background click
        document.getElementById('diagnosticModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'diagnosticModal') {
                this.closeDiagnosticModal();
            }
        });
    }

    /**
     * Check if API key is set
     */
    checkApiKey() {
        const savedKey = localStorage.getItem('gridpulse_api_key');
        if (savedKey) {
            gridAgent.setApiKey(savedKey);
            document.getElementById('apiKeySection').classList.add('hidden');
        } else {
            document.getElementById('apiKeySection').classList.remove('hidden');
        }
    }

    /**
     * Save API key
     */
    saveApiKey() {
        const apiKey = document.getElementById('apiKeyInput').value.trim();
        if (apiKey) {
            localStorage.setItem('gridpulse_api_key', apiKey);
            gridAgent.setApiKey(apiKey);
            document.getElementById('apiKeySection').classList.add('hidden');
            document.getElementById('apiKeyInput').value = '';
            this.showNotification('API key saved successfully', 'success');
        }
    }

    /**
     * Populate zone select dropdown
     */
    populateZoneSelect() {
        const select = document.getElementById('zoneSelect');
        GRID_ZONES.forEach(zone => {
            const option = document.createElement('option');
            option.value = zone.id;
            option.textContent = `${zone.name} (${zone.id})`;
            select.appendChild(option);
        });
    }

    /**
     * Handle zone click from map
     */
    handleZoneClick(zoneId) {
        document.getElementById('zoneSelect').value = zoneId;
        document.getElementById('faultDescription').focus();
    }

    /**
     * Handle fault report submission
     */
    async handleFaultReport() {
        const zoneId = document.getElementById('zoneSelect').value;
        const faultType = document.getElementById('faultTypeSelect').value;
        const description = document.getElementById('faultDescription').value.trim();
        const severity = document.getElementById('severitySelect').value;

        if (!zoneId || !faultType || !description) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Create ticket
        const ticket = {
            id: `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
            zoneId: zoneId,
            faultType: faultType,
            description: description,
            severity: severity,
            status: CONFIG.TICKET_STATUS.PENDING,
            timestamp: new Date().toISOString(),
            diagnostic: null,
            resolutionTime: null
        };

        // Add ticket
        this.tickets.unshift(ticket);
        this.stats.totalTickets++;

        // Save data
        this.saveData();

        // Update UI
        this.updateUI();
        this.showNotification('Ticket created successfully', 'success');

        // Clear form
        document.getElementById('faultReportForm').reset();

        // Get AI diagnostic
        await this.getDiagnostic(ticket);
    }

    /**
     * Get AI diagnostic for ticket
     */
    async getDiagnostic(ticket) {
        // Show diagnostic modal
        this.showDiagnosticModal(ticket);

        try {
            const result = await gridAgent.diagnoseFault(ticket);
            
            if (result.success) {
                ticket.diagnostic = result.diagnostic;
                ticket.aiAssisted = true;
                this.stats.aiAssistedTickets++;
            } else {
                ticket.diagnostic = result.diagnostic;
                ticket.aiAssisted = false;
                this.showNotification('Using fallback diagnostic (AI unavailable)', 'warning');
            }

            // Update ticket status to In Progress
            ticket.status = CONFIG.TICKET_STATUS.IN_PROGRESS;

            // Save and update UI
            this.saveData();
            this.updateUI();
            this.displayDiagnostic(ticket, result.diagnostic);

        } catch (error) {
            console.error('Diagnostic error:', error);
            ticket.diagnostic = gridAgent.getFallbackDiagnostic(ticket);
            ticket.aiAssisted = false;
            this.saveData();
            this.displayDiagnostic(ticket, ticket.diagnostic);
            this.showNotification('Error getting diagnostic. Using fallback.', 'error');
        }
    }

    /**
     * Show diagnostic modal
     */
    showDiagnosticModal(ticket) {
        const modal = document.getElementById('diagnosticModal');
        const content = document.getElementById('diagnosticContent');
        
        content.innerHTML = `
            <div class="text-center py-8">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                <p class="mt-4 text-gray-400">Analyzing fault...</p>
                <p class="mt-2 text-sm text-gray-500">Ticket: ${ticket.id}</p>
            </div>
        `;
        
        modal.classList.remove('hidden');
    }

    /**
     * Display diagnostic results
     */
    displayDiagnostic(ticket, diagnostic) {
        const content = document.getElementById('diagnosticContent');
        const zone = getZoneById(ticket.zoneId);

        const html = `
            <div class="space-y-6">
                <!-- Ticket Info -->
                <div class="bg-gray-700 rounded-lg p-4">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm text-gray-400">Ticket ID</span>
                        <span class="font-mono font-semibold">${ticket.id}</span>
                    </div>
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm text-gray-400">Zone</span>
                        <span class="font-semibold">${zone?.name || ticket.zoneId}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-400">Fault Type</span>
                        <span class="font-semibold">${ticket.faultType}</span>
                    </div>
                </div>

                <!-- Grid Data Analyzed -->
                ${zone ? `
                <div class="diagnostic-section">
                    <h4><i class="fas fa-network-wired"></i> Grid Data Analyzed</h4>
                    <div class="bg-gray-700 rounded-lg p-4 space-y-2">
                        <div class="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <span class="text-gray-400">Substations:</span>
                                <span class="text-white ml-2">${zone.substations.join(', ')}</span>
                            </div>
                            <div>
                                <span class="text-gray-400">Transformers:</span>
                                <span class="text-white ml-2">${zone.transformers.join(', ')}</span>
                            </div>
                            <div>
                                <span class="text-gray-400">Feeders:</span>
                                <span class="text-white ml-2">${zone.feeders.join(', ')}</span>
                            </div>
                            <div>
                                <span class="text-gray-400">Avg Load:</span>
                                <span class="text-yellow-400 ml-2 font-semibold">${zone.avgLoad}</span>
                            </div>
                        </div>
                        <div class="mt-3 pt-3 border-t border-gray-600">
                            <p class="text-xs text-gray-400 italic">
                                <i class="fas fa-info-circle mr-1"></i>
                                AI analyzed this grid topology to identify probable causes and recommend actions
                            </p>
                        </div>
                    </div>
                </div>
                ` : ''}

                <!-- Classification -->
                <div class="diagnostic-section">
                    <h4><i class="fas fa-tag"></i> Classification</h4>
                    <p class="text-lg font-semibold text-blue-400">${diagnostic.classification || ticket.faultType}</p>
                </div>

                <!-- Root Cause Analysis -->
                <div class="diagnostic-section">
                    <h4><i class="fas fa-search"></i> Root Cause Analysis</h4>
                    <p>${diagnostic.rootCauseAnalysis || 'Analysis pending'}</p>
                </div>

                <!-- Immediate Actions -->
                <div class="diagnostic-section">
                    <h4><i class="fas fa-bolt"></i> Immediate Actions</h4>
                    <ul>
                        ${(diagnostic.immediateActions || []).map(action => 
                            `<li class="action-item">${action}</li>`
                        ).join('')}
                    </ul>
                </div>

                <!-- Investigation Steps -->
                <div class="diagnostic-section">
                    <h4><i class="fas fa-clipboard-list"></i> Investigation Steps</h4>
                    <ul>
                        ${(diagnostic.investigationSteps || []).map((step, idx) => 
                            `<li class="action-item">${idx + 1}. ${step}</li>`
                        ).join('')}
                    </ul>
                </div>

                <!-- Probable Causes -->
                <div class="diagnostic-section">
                    <h4><i class="fas fa-exclamation-circle"></i> Probable Causes</h4>
                    <ul>
                        ${(diagnostic.probableCauses || []).map(cause => 
                            `<li class="cause-item">${cause}</li>`
                        ).join('')}
                    </ul>
                </div>

                <!-- Risk Assessment -->
                <div class="diagnostic-section">
                    <h4><i class="fas fa-shield-alt"></i> Risk Assessment</h4>
                    <p>${diagnostic.riskAssessment || 'Risk assessment pending'}</p>
                </div>

                <!-- Resolution Info -->
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-gray-700 rounded-lg p-4">
                        <div class="text-sm text-gray-400 mb-1">Estimated Resolution</div>
                        <div class="text-xl font-bold text-green-400">${diagnostic.estimatedResolutionTime || 'Unknown'}</div>
                    </div>
                    <div class="bg-gray-700 rounded-lg p-4">
                        <div class="text-sm text-gray-400 mb-1">Recommended Team</div>
                        <div class="text-lg font-semibold text-blue-400">${diagnostic.recommendedTeam || 'Field Crew'}</div>
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex space-x-3">
                    ${ticket.status === CONFIG.TICKET_STATUS.RESOLVED ? `
                    <div class="flex-1 bg-gray-600 text-gray-400 font-semibold py-2 px-4 rounded-lg text-center cursor-not-allowed">
                        <i class="fas fa-check-circle mr-2"></i>Resolved
                    </div>
                    <div class="flex-1 bg-gray-600 text-gray-400 font-semibold py-2 px-4 rounded-lg text-center cursor-not-allowed">
                        <i class="fas fa-lock mr-2"></i>Ticket Closed
                    </div>
                    ` : `
                    <button onclick="app.markTicketInProgress('${ticket.id}')" 
                            class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors ${ticket.status === CONFIG.TICKET_STATUS.IN_PROGRESS ? 'opacity-75 cursor-not-allowed' : ''}"
                            ${ticket.status === CONFIG.TICKET_STATUS.IN_PROGRESS ? 'disabled' : ''}>
                        <i class="fas fa-play mr-2"></i>${ticket.status === CONFIG.TICKET_STATUS.IN_PROGRESS ? 'Investigation Started' : 'Start Investigation'}
                    </button>
                    <button onclick="app.markTicketResolved('${ticket.id}')" 
                            class="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                        <i class="fas fa-check mr-2"></i>Mark Resolved
                    </button>
                    `}
                </div>
            </div>
        `;

        content.innerHTML = html;
    }

    /**
     * Close diagnostic modal
     */
    closeDiagnosticModal() {
        document.getElementById('diagnosticModal').classList.add('hidden');
    }

    /**
     * Mark ticket as in progress
     */
    markTicketInProgress(ticketId) {
        const ticket = this.tickets.find(t => t.id === ticketId);
        if (ticket && ticket.status !== CONFIG.TICKET_STATUS.RESOLVED) {
            ticket.status = CONFIG.TICKET_STATUS.IN_PROGRESS;
            ticket.inProgressTime = new Date().toISOString();
            this.saveData();
            this.updateUI();
            // Refresh the diagnostic modal to show updated status
            if (ticket.diagnostic) {
                this.displayDiagnostic(ticket, ticket.diagnostic);
            }
            this.showNotification('Ticket marked as In Progress - Investigation started', 'success');
        }
    }

    /**
     * Mark ticket as resolved
     */
    markTicketResolved(ticketId) {
        const ticket = this.tickets.find(t => t.id === ticketId);
        if (ticket) {
            ticket.status = CONFIG.TICKET_STATUS.RESOLVED;
            ticket.resolvedTime = new Date().toISOString();
            
            // Calculate resolution time
            const startTime = new Date(ticket.timestamp);
            const endTime = new Date(ticket.resolvedTime);
            const resolutionMinutes = Math.round((endTime - startTime) / 60000);
            ticket.resolutionTime = resolutionMinutes;
            
            this.stats.resolvedTickets++;
            this.stats.totalResolutionTime += resolutionMinutes;
            
            this.saveData();
            this.updateUI();
            // Refresh the diagnostic modal to show resolved status
            if (ticket.diagnostic) {
                this.displayDiagnostic(ticket, ticket.diagnostic);
            }
            this.showNotification(`Ticket resolved in ${resolutionMinutes} minutes`, 'success');
        }
    }

    /**
     * Filter tickets by status
     */
    filterTickets(status) {
        this.updateUI(status);
    }

    /**
     * Update UI elements
     */
    updateUI(filterStatus = 'all') {
        // Filter tickets
        let displayedTickets = this.tickets;
        if (filterStatus !== 'all') {
            displayedTickets = this.tickets.filter(t => t.status === filterStatus);
        }

        // Update active tickets count
        const activeCount = this.tickets.filter(t => 
            t.status !== CONFIG.TICKET_STATUS.RESOLVED
        ).length;
        document.getElementById('activeTicketsCount').textContent = activeCount;

        // Update statistics
        document.getElementById('totalTickets').textContent = this.stats.totalTickets;
        document.getElementById('resolvedTickets').textContent = this.stats.resolvedTickets;
        
        const avgResolution = this.stats.resolvedTickets > 0 
            ? Math.round(this.stats.totalResolutionTime / this.stats.resolvedTickets)
            : 0;
        document.getElementById('avgResolution').textContent = avgResolution > 0 ? `${avgResolution} min` : '-- min';

        const aiEfficiency = this.stats.totalTickets > 0
            ? Math.round((this.stats.aiAssistedTickets / this.stats.totalTickets) * 100)
            : 0;
        document.getElementById('aiEfficiency').textContent = `${aiEfficiency}%`;

        // Update tickets list
        this.renderTicketsList(displayedTickets);
    }

    /**
     * Render tickets list
     */
    renderTicketsList(tickets) {
        const container = document.getElementById('ticketsList');
        
        if (tickets.length === 0) {
            container.innerHTML = `
                <div class="text-center text-gray-500 py-8">
                    <i class="fas fa-inbox text-4xl mb-2"></i>
                    <p>No tickets found</p>
                </div>
            `;
            return;
        }

        container.innerHTML = tickets.map(ticket => {
            const zone = getZoneById(ticket.zoneId);
            const severityConfig = CONFIG.SEVERITY[ticket.severity] || CONFIG.SEVERITY.Medium;
            const statusClass = ticket.status.toLowerCase().replace(' ', '-');

            return `
                <div class="ticket-card ${ticket.severity.toLowerCase()}" onclick="app.viewTicket('${ticket.id}')">
                    <div class="flex items-start justify-between mb-2">
                        <div class="flex-1">
                            <div class="flex items-center space-x-2 mb-1">
                                <span class="font-mono text-xs text-gray-400">${ticket.id}</span>
                                <span class="severity-badge ${ticket.severity.toLowerCase()}">${ticket.severity}</span>
                                <span class="status-badge ${statusClass}">${ticket.status}</span>
                            </div>
                            <h3 class="font-semibold text-white mb-1">${ticket.faultType}</h3>
                            <p class="text-sm text-gray-400 mb-2">${zone?.name || ticket.zoneId}</p>
                            <p class="text-sm text-gray-300 line-clamp-2">${ticket.description}</p>
                        </div>
                        ${ticket.aiAssisted ? '<i class="fas fa-robot text-blue-400 ml-2" title="AI Assisted"></i>' : ''}
                    </div>
                    <div class="flex items-center justify-between text-xs text-gray-500 mt-3">
                        <span><i class="far fa-clock mr-1"></i>${new Date(ticket.timestamp).toLocaleString()}</span>
                        ${ticket.resolutionTime ? `<span class="text-green-400"><i class="fas fa-check-circle mr-1"></i>Resolved in ${ticket.resolutionTime} min</span>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    /**
     * View ticket details
     */
    viewTicket(ticketId) {
        const ticket = this.tickets.find(t => t.id === ticketId);
        if (ticket) {
            if (ticket.diagnostic) {
                // Already has diagnostic - just display it without re-analyzing
                this.showDiagnosticModal(ticket);
                this.displayDiagnostic(ticket, ticket.diagnostic);
            } else {
                // No diagnostic yet - get AI analysis
                this.getDiagnostic(ticket);
            }
        }
    }

    /**
     * Start clock
     */
    startClock() {
        const updateClock = () => {
            const now = new Date();
            document.getElementById('currentTime').textContent = 
                now.toLocaleTimeString('en-US', { hour12: false });
        };
        updateClock();
        setInterval(updateClock, 1000);
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'info') {
        // Simple notification (can be enhanced with a toast library)
        const colors = {
            success: 'green',
            error: 'red',
            warning: 'yellow',
            info: 'blue'
        };
        console.log(`[${type.toUpperCase()}] ${message}`);
        // You can add a toast notification UI here
    }

    /**
     * Save data to localStorage
     */
    saveData() {
        localStorage.setItem(CONFIG.STORAGE_KEYS.TICKETS, JSON.stringify(this.tickets));
        localStorage.setItem(CONFIG.STORAGE_KEYS.STATS, JSON.stringify(this.stats));
    }

    /**
     * Load data from localStorage
     */
    loadData() {
        const savedTickets = localStorage.getItem(CONFIG.STORAGE_KEYS.TICKETS);
        const savedStats = localStorage.getItem(CONFIG.STORAGE_KEYS.STATS);

        if (savedTickets) {
            this.tickets = JSON.parse(savedTickets);
        }

        if (savedStats) {
            this.stats = { ...this.stats, ...JSON.parse(savedStats) };
        }
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new GridPulseApp();
});

