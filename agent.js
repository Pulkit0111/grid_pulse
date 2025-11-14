// GridPulse - AI Agent Integration with OpenAI

class GridAgent {
    constructor() {
        this.apiKey = CONFIG.OPENAI_API_KEY;
        this.model = CONFIG.OPENAI_MODEL;
        this.apiUrl = CONFIG.OPENAI_API_URL;
    }

    /**
     * Set API key
     */
    setApiKey(apiKey) {
        this.apiKey = apiKey;
        CONFIG.OPENAI_API_KEY = apiKey;
    }

    /**
     * Check if API key is configured
     */
    hasApiKey() {
        return this.apiKey && this.apiKey.trim() !== '';
    }

    /**
     * Generate diagnostic analysis for a fault
     */
    async diagnoseFault(ticket) {
        if (!this.hasApiKey()) {
            throw new Error('OpenAI API key not configured. Please set your API key in the settings.');
        }

        const zone = getZoneById(ticket.zoneId);
        const zoneInfo = zone ? `
Zone: ${zone.name} (${zone.id})
Substations: ${zone.substations.join(', ')}
Transformers: ${zone.transformers.join(', ')}
Feeders: ${zone.feeders.join(', ')}
Average Load: ${zone.avgLoad}
Priority: ${zone.priority}
        `.trim() : 'Zone information not available';

        const systemPrompt = `You are an expert electrical grid fault diagnosis AI assistant for GridPulse, a smart power grid management system. Your role is to analyze reported faults and provide actionable diagnostic insights.

Your response must be structured JSON with the following format:
{
    "classification": "fault type classification",
    "rootCauseAnalysis": "detailed analysis of probable root causes",
    "immediateActions": ["action 1", "action 2", "action 3"],
    "investigationSteps": ["step 1", "step 2", "step 3"],
    "probableCauses": ["cause 1", "cause 2", "cause 3"],
    "estimatedResolutionTime": "estimated time in minutes",
    "riskAssessment": "assessment of risks and impact",
    "recommendedTeam": "which team should handle this (e.g., Field Crew, Maintenance, Safety)",
    "priority": "Critical/High/Medium/Low"
}

Be concise, technical but accessible, and focus on actionable insights. Consider grid topology, load patterns, and common failure modes.`;

        const userPrompt = `Analyze the following fault report:

**Zone Information:**
${zoneInfo}

**Fault Report:**
- Type: ${ticket.faultType}
- Severity: ${ticket.severity}
- Description: ${ticket.description}
- Reported: ${new Date(ticket.timestamp).toLocaleString()}

Provide a comprehensive diagnostic analysis including classification, root cause analysis, immediate actions, investigation steps, probable causes, estimated resolution time, risk assessment, recommended team, and priority level.`;

        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: userPrompt }
                    ],
                    temperature: CONFIG.AGENT.TEMPERATURE,
                    max_tokens: CONFIG.AGENT.MAX_TOKENS
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error?.message || `API error: ${response.status}`);
            }

            const data = await response.json();
            const content = data.choices[0].message.content;

            // Try to parse JSON from response
            let diagnostic;
            try {
                // Extract JSON from markdown code blocks if present
                const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/) || content.match(/```\s*([\s\S]*?)\s*```/);
                const jsonContent = jsonMatch ? jsonMatch[1] : content;
                diagnostic = JSON.parse(jsonContent);
            } catch (e) {
                // If JSON parsing fails, create structured response from text
                diagnostic = this.parseTextResponse(content);
            }

            return {
                success: true,
                diagnostic: diagnostic,
                rawResponse: content,
                timestamp: new Date().toISOString()
            };

        } catch (error) {
            console.error('AI Agent Error:', error);
            return {
                success: false,
                error: error.message,
                diagnostic: this.getFallbackDiagnostic(ticket)
            };
        }
    }

    /**
     * Parse text response into structured format
     */
    parseTextResponse(text) {
        const diagnostic = {
            classification: 'Unknown',
            rootCauseAnalysis: '',
            immediateActions: [],
            investigationSteps: [],
            probableCauses: [],
            estimatedResolutionTime: 'Unknown',
            riskAssessment: '',
            recommendedTeam: 'Field Crew',
            priority: 'Medium'
        };

        // Extract classification
        const classificationMatch = text.match(/classification[:\-]?\s*(.+?)(?:\n|$)/i);
        if (classificationMatch) {
            diagnostic.classification = classificationMatch[1].trim();
        }

        // Extract root cause analysis
        const rootCauseMatch = text.match(/root cause[:\-]?\s*(.+?)(?:\n\n|\n(?=[A-Z])|$)/is);
        if (rootCauseMatch) {
            diagnostic.rootCauseAnalysis = rootCauseMatch[1].trim();
        }

        // Extract immediate actions
        const actionsMatch = text.match(/immediate actions?[:\-]?\s*(.+?)(?:\n\n|\n(?=[A-Z])|$)/is);
        if (actionsMatch) {
            const actions = actionsMatch[1].split(/\n[-•*]\s*/).filter(a => a.trim());
            diagnostic.immediateActions = actions.length > 0 ? actions : [actionsMatch[1].trim()];
        }

        // Extract investigation steps
        const stepsMatch = text.match(/investigation steps?[:\-]?\s*(.+?)(?:\n\n|\n(?=[A-Z])|$)/is);
        if (stepsMatch) {
            const steps = stepsMatch[1].split(/\n[-•*]\s*/).filter(s => s.trim());
            diagnostic.investigationSteps = steps.length > 0 ? steps : [stepsMatch[1].trim()];
        }

        // Extract probable causes
        const causesMatch = text.match(/probable causes?[:\-]?\s*(.+?)(?:\n\n|\n(?=[A-Z])|$)/is);
        if (causesMatch) {
            const causes = causesMatch[1].split(/\n[-•*]\s*/).filter(c => c.trim());
            diagnostic.probableCauses = causes.length > 0 ? causes : [causesMatch[1].trim()];
        }

        // Extract estimated resolution time
        const timeMatch = text.match(/estimated resolution time[:\-]?\s*(.+?)(?:\n|$)/i);
        if (timeMatch) {
            diagnostic.estimatedResolutionTime = timeMatch[1].trim();
        }

        // Extract risk assessment
        const riskMatch = text.match(/risk assessment[:\-]?\s*(.+?)(?:\n\n|\n(?=[A-Z])|$)/is);
        if (riskMatch) {
            diagnostic.riskAssessment = riskMatch[1].trim();
        }

        // Extract recommended team
        const teamMatch = text.match(/recommended team[:\-]?\s*(.+?)(?:\n|$)/i);
        if (teamMatch) {
            diagnostic.recommendedTeam = teamMatch[1].trim();
        }

        return diagnostic;
    }

    /**
     * Get fallback diagnostic when AI fails
     */
    getFallbackDiagnostic(ticket) {
        const zone = getZoneById(ticket.zoneId);
        const faultScenarios = getFaultsByZone(ticket.zoneId);
        const similarFault = faultScenarios.find(f => f.type === ticket.faultType) || faultScenarios[0];

        return {
            classification: ticket.faultType || 'Unknown',
            rootCauseAnalysis: similarFault ? 
                `Based on historical data, this type of fault in ${zone?.name || 'this zone'} typically occurs due to: ${similarFault.typicalCauses.join(', ')}.` :
                'Analysis requires further investigation.',
            immediateActions: [
                'Check feeder status and circuit breakers',
                'Verify transformer load and temperature',
                'Inspect for visible damage or safety hazards'
            ],
            investigationSteps: [
                'Review SCADA data for voltage and current anomalies',
                'Check protection relay logs',
                'Inspect physical equipment for damage',
                'Verify load distribution across phases'
            ],
            probableCauses: similarFault?.typicalCauses || ['Equipment failure', 'Overload', 'Grid instability'],
            estimatedResolutionTime: similarFault ? `${similarFault.avgResolutionTime} minutes` : '60-120 minutes',
            riskAssessment: `This ${ticket.severity.toLowerCase()} severity fault affects ${zone?.name || 'the zone'}. ${ticket.severity === 'Critical' ? 'Immediate action required to prevent cascading failures.' : 'Standard response procedures apply.'}`,
            recommendedTeam: ticket.severity === 'Critical' ? 'Emergency Response Team' : 'Field Crew',
            priority: ticket.severity
        };
    }
}

// Initialize global agent instance
const gridAgent = new GridAgent();

