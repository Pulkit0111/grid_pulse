# GridPulse - AI-Powered Grid Fault Management System

GridPulse is an intelligent power grid fault detection and management system that leverages artificial intelligence to help utility operators quickly diagnose, prioritize, and resolve electrical grid faults. This system demonstrates how modern AI technology can enhance grid reliability and reduce outage times.

## What is a Power Grid?

A power grid is a complex network of electrical infrastructure that delivers electricity from power plants to homes, businesses, and industries. Think of it like a highway system, but for electricity:

- **Power Plants** generate electricity (like factories producing goods)
- **Transmission Lines** carry high-voltage electricity over long distances (like highways)
- **Substations** reduce voltage and distribute power to local areas (like intersections)
- **Distribution Lines** deliver electricity to neighborhoods (like local streets)
- **Transformers** adjust voltage levels for safe use (like adapters)
- **Consumers** use electricity in homes and businesses (final destinations)

The grid is divided into **zones** - geographic areas served by specific substations and distribution equipment. Each zone has multiple components that must work together to ensure reliable power delivery.

## Why Grid Fault Management Matters

When something goes wrong in the power grid - like equipment failure, overload, or damage from weather - it can cause:

- **Power Outages**: Complete loss of electricity to affected areas
- **Low Voltage**: Insufficient power that can damage appliances and equipment
- **Safety Hazards**: Exposed wires, equipment fires, or electrical risks
- **Economic Impact**: Businesses lose productivity, data centers go offline, hospitals need backup power

Quick detection and resolution of faults is critical. Every minute of downtime costs money, disrupts lives, and can create dangerous situations.

## How GridPulse Works

GridPulse simulates a modern utility control center where operators monitor the grid and respond to faults. Here's how it works:

### 1. **Fault Reporting**
When a fault occurs (reported by sensors, field crews, or customers), operators create a ticket with:
- Which zone is affected
- Type of fault (outage, low voltage, equipment failure, etc.)
- Severity level (Critical, High, Medium, Low)
- Description of the problem

### 2. **AI-Powered Diagnosis**
GridPulse uses OpenAI's GPT-4o-mini model to analyze each fault and provide:
- **Classification**: What type of fault is this?
- **Root Cause Analysis**: Why did this happen?
- **Immediate Actions**: What should operators do right now?
- **Investigation Steps**: How to systematically diagnose the problem
- **Probable Causes**: Most likely reasons based on grid topology and patterns
- **Risk Assessment**: How serious is this and what's the impact?
- **Resolution Estimate**: How long will it take to fix?
- **Team Assignment**: Which crew should handle this?

### 3. **Workflow Management**
The system tracks each ticket through stages:
- **Pending**: Newly reported, awaiting analysis
- **In Progress**: Investigation and repair underway
- **Resolved**: Fault fixed, power restored

### 4. **Visualization**
An interactive map shows:
- All grid zones with their priority levels
- Active faults highlighted by severity
- Real-time status updates
- Geographic context for quick understanding

### 5. **Performance Tracking**
GridPulse tracks statistics:
- Total tickets handled
- Average resolution time
- AI assistance rate
- System efficiency improvements

## The Value of AI in Grid Management

Traditional grid management relies heavily on:
- Manual analysis by experienced engineers
- Historical knowledge and intuition
- Time-consuming investigation processes
- Reactive response to problems

**AI-enhanced grid management provides:**

1. **Faster Response**: AI analyzes faults instantly, providing immediate diagnostic insights
2. **Consistent Analysis**: Every fault gets comprehensive analysis, not just critical ones
3. **Knowledge Amplification**: AI incorporates vast knowledge of grid patterns and failure modes
4. **Prioritization**: Helps operators focus on the most critical issues first
5. **Learning**: System improves over time by analyzing resolution patterns

**Real-world impact**: Utilities using AI-assisted fault management report 30-50% reduction in outage duration and improved grid reliability.

## Features

- **Interactive Map**: Click zones on the map to quickly report faults
- **Comprehensive Fault Types**: Supports 10+ fault categories (outages, voltage issues, equipment failures, safety hazards, etc.)
- **AI Diagnostics**: Intelligent analysis with actionable recommendations
- **Ticket Management**: Track faults from report to resolution
- **Statistics Dashboard**: Monitor system performance and efficiency
- **Persistent Storage**: Tickets saved in browser storage for continuity
- **Modern UI**: Professional control center interface with dark theme

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Styling**: Tailwind CSS (CDN)
- **Icons**: Font Awesome
- **Mapping**: Folium (Python) for interactive geographic visualization
- **AI**: OpenAI GPT-4o-mini API for intelligent diagnostics
- **Storage**: Browser localStorage for data persistence

## Setup Instructions

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.7+ (for map generation)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or download this repository**

2. **Install Python dependencies** (for map generation):
   ```bash
   pip install -r requirements.txt
   ```
   
   Or use a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Generate the interactive map**:
   ```bash
   python3 map-generator.py
   ```
   This creates `assets/map.html` with the grid zone visualization.

4. **Set up your OpenAI API key**:
   - Open `index.html` in a web browser
   - When prompted, enter your OpenAI API key in the settings panel
   - The key is stored securely in your browser's localStorage

### Running the Application

1. **Open `index.html` in your web browser**
   - You can use a local web server for better security:
     ```bash
     python3 -m http.server 8000
     ```
     Then navigate to `http://localhost:8000`

2. **Start using GridPulse**:
   - Click zones on the map or use the form to report faults
   - View AI-powered diagnostics
   - Track tickets through resolution
   - Monitor statistics

## Usage Guide

### Reporting a Fault

1. **Select a Zone**: Choose from the dropdown or click on the map
2. **Choose Fault Type**: Select the appropriate category
3. **Describe the Issue**: Provide details about what's happening
4. **Set Severity**: Critical, High, Medium, or Low
5. **Submit**: Click "Submit Ticket"

### Viewing Diagnostics

- Click any ticket in the list to view AI diagnostic analysis
- Review immediate actions, investigation steps, and probable causes
- Use the diagnostic to guide your response

### Managing Tickets

- **Filter**: Use the status filter to view specific ticket types
- **Update Status**: Mark tickets as "In Progress" or "Resolved"
- **View History**: All tickets are saved and persist between sessions

## Understanding Grid Zones

GridPulse includes 12 simulated zones representing different areas:

- **Central Business District**: High-priority commercial area
- **Residential Sectors**: Housing areas with medium-high priority
- **Industrial Complex**: Heavy load, critical infrastructure
- **Commercial Hubs**: Business districts
- **Special Zones**: Hospitals, educational campuses, tech parks

Each zone has:
- Substations (voltage transformation points)
- Transformers (voltage adjustment equipment)
- Feeders (power distribution lines)
- Consumer blocks (areas served)

## Fault Types Explained

- **Power Outage**: Complete loss of electricity
- **Low Voltage**: Insufficient voltage levels (can damage equipment)
- **Overload**: Equipment operating beyond safe capacity
- **Equipment Failure**: Broken transformers, breakers, or other components
- **Phase Imbalance**: Uneven distribution across electrical phases
- **Safety Issue**: Hazards like downed lines or exposed equipment
- **Frequent Tripping**: Circuit breakers repeatedly activating
- **Power Quality**: Voltage fluctuations, harmonics, flickering
- **Grid Instability**: Frequency or voltage oscillations

## Security & Privacy

- **API Keys**: Your OpenAI API key is stored locally in your browser only
- **No Data Transmission**: Fault reports and diagnostics stay on your machine
- **Local Storage**: All data is stored in browser localStorage (not sent to servers)
- **Open Source**: Review the code to understand exactly what happens

## Troubleshooting

### Map not loading
- Ensure `assets/map.html` exists (run `map-generator.py`)
- Check browser console for errors
- Try refreshing the page

### AI diagnostics not working
- Verify your OpenAI API key is set correctly
- Check your API key has credits/quota available
- Review browser console for error messages
- Fallback diagnostics will be used if AI is unavailable

### Tickets not saving
- Ensure localStorage is enabled in your browser
- Check browser storage limits
- Try clearing old data and starting fresh

## Future Enhancements

Potential improvements for GridPulse:

- Real-time sensor data integration
- Historical fault pattern analysis
- Predictive maintenance recommendations
- Multi-operator collaboration features
- Mobile app for field crews
- Integration with SCADA systems
- Weather data overlay
- Customer notification system

## Learning Resources

For students and professionals interested in power systems:

- **IEEE Power & Energy Society**: Industry standards and research
- **Smart Grid**: Modern grid technologies and automation
- **Outage Management**: How utilities handle faults in real systems
- **AI in Utilities**: Applications of machine learning in energy

## Contributing

This is an educational project demonstrating AI applications in power systems. Contributions, suggestions, and improvements are welcome!

## License

This project is provided as-is for educational purposes.

## Contact & Support

For questions, issues, or suggestions, please refer to the project repository.

---

**GridPulse** - Empowering the future of grid management with AI intelligence.

