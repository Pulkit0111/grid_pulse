// GridPulse - Grid Zone and Fault Scenario Data

const GRID_ZONES = [
    {
        id: 'ZONE_01',
        name: 'Central Business District',
        lat: 28.6139,
        lon: 77.2090,
        substations: ['SS-101', 'SS-102'],
        transformers: ['T-101A', 'T-101B', 'T-102A'],
        feeders: ['F-101', 'F-102', 'F-103'],
        consumerBlocks: ['CB-101', 'CB-102', 'CB-103', 'CB-104'],
        avgLoad: 'High',
        priority: 'Critical'
    },
    {
        id: 'ZONE_02',
        name: 'Residential Sector North',
        lat: 28.6500,
        lon: 77.1900,
        substations: ['SS-201'],
        transformers: ['T-201A', 'T-201B'],
        feeders: ['F-201', 'F-202'],
        consumerBlocks: ['CB-201', 'CB-202', 'CB-203'],
        avgLoad: 'Medium',
        priority: 'High'
    },
    {
        id: 'ZONE_03',
        name: 'Industrial Complex East',
        lat: 28.6200,
        lon: 77.2500,
        substations: ['SS-301', 'SS-302'],
        transformers: ['T-301A', 'T-301B', 'T-302A'],
        feeders: ['F-301', 'F-302', 'F-303', 'F-304'],
        consumerBlocks: ['CB-301', 'CB-302'],
        avgLoad: 'Very High',
        priority: 'Critical'
    },
    {
        id: 'ZONE_04',
        name: 'Residential Sector South',
        lat: 28.5800,
        lon: 77.2100,
        substations: ['SS-401'],
        transformers: ['T-401A', 'T-401B'],
        feeders: ['F-401', 'F-402'],
        consumerBlocks: ['CB-401', 'CB-402', 'CB-403', 'CB-404'],
        avgLoad: 'Medium',
        priority: 'High'
    },
    {
        id: 'ZONE_05',
        name: 'Commercial Hub West',
        lat: 28.6100,
        lon: 77.1700,
        substations: ['SS-501'],
        transformers: ['T-501A', 'T-501B', 'T-501C'],
        feeders: ['F-501', 'F-502'],
        consumerBlocks: ['CB-501', 'CB-502', 'CB-503'],
        avgLoad: 'High',
        priority: 'High'
    },
    {
        id: 'ZONE_06',
        name: 'Mixed Residential-Commercial',
        lat: 28.6400,
        lon: 77.2200,
        substations: ['SS-601'],
        transformers: ['T-601A', 'T-601B'],
        feeders: ['F-601', 'F-602', 'F-603'],
        consumerBlocks: ['CB-601', 'CB-602', 'CB-603'],
        avgLoad: 'Medium-High',
        priority: 'Medium'
    },
    {
        id: 'ZONE_07',
        name: 'Tech Park Area',
        lat: 28.6000,
        lon: 77.2300,
        substations: ['SS-701'],
        transformers: ['T-701A', 'T-701B'],
        feeders: ['F-701', 'F-702'],
        consumerBlocks: ['CB-701', 'CB-702'],
        avgLoad: 'High',
        priority: 'High'
    },
    {
        id: 'ZONE_08',
        name: 'Suburban Residential',
        lat: 28.6700,
        lon: 77.2000,
        substations: ['SS-801'],
        transformers: ['T-801A'],
        feeders: ['F-801', 'F-802'],
        consumerBlocks: ['CB-801', 'CB-802', 'CB-803'],
        avgLoad: 'Low-Medium',
        priority: 'Medium'
    },
    {
        id: 'ZONE_09',
        name: 'Hospital & Medical District',
        lat: 28.5900,
        lon: 77.1900,
        substations: ['SS-901'],
        transformers: ['T-901A', 'T-901B'],
        feeders: ['F-901', 'F-902'],
        consumerBlocks: ['CB-901'],
        avgLoad: 'High',
        priority: 'Critical'
    },
    {
        id: 'ZONE_10',
        name: 'Educational Campus',
        lat: 28.6300,
        lon: 77.2400,
        substations: ['SS-1001'],
        transformers: ['T-1001A'],
        feeders: ['F-1001', 'F-1002'],
        consumerBlocks: ['CB-1001', 'CB-1002'],
        avgLoad: 'Medium',
        priority: 'High'
    },
    {
        id: 'ZONE_11',
        name: 'Warehouse District',
        lat: 28.5700,
        lon: 77.2300,
        substations: ['SS-1101'],
        transformers: ['T-1101A', 'T-1101B'],
        feeders: ['F-1101'],
        consumerBlocks: ['CB-1101'],
        avgLoad: 'Medium',
        priority: 'Medium'
    },
    {
        id: 'ZONE_12',
        name: 'High-Density Residential',
        lat: 28.6600,
        lon: 77.1800,
        substations: ['SS-1201'],
        transformers: ['T-1201A', 'T-1201B'],
        feeders: ['F-1201', 'F-1202', 'F-1203'],
        consumerBlocks: ['CB-1201', 'CB-1202', 'CB-1203', 'CB-1204'],
        avgLoad: 'High',
        priority: 'High'
    }
];

const FAULT_SCENARIOS = [
    // Power Outage Scenarios
    {
        id: 'FAULT_001',
        type: 'Power Outage',
        severity: 'Critical',
        title: 'Complete power loss in Central Business District',
        description: 'All feeders in Zone 01 are down. No power supply to entire CBD area.',
        typicalCauses: ['Transformer failure', 'Feeder line break', 'Substation equipment fault'],
        avgResolutionTime: 120, // minutes
        affectedZones: ['ZONE_01'],
        priority: 'Critical'
    },
    {
        id: 'FAULT_002',
        type: 'Power Outage',
        severity: 'High',
        title: 'Partial outage in Residential Sector North',
        description: 'Feeder F-201 is tripped. Blocks CB-201 and CB-202 affected.',
        typicalCauses: ['Overload', 'Short circuit', 'Equipment malfunction'],
        avgResolutionTime: 90,
        affectedZones: ['ZONE_02'],
        priority: 'High'
    },
    {
        id: 'FAULT_003',
        type: 'Power Outage',
        severity: 'Critical',
        title: 'Industrial Complex East - Complete blackout',
        description: 'Both substations SS-301 and SS-302 offline. All industrial operations halted.',
        typicalCauses: ['Cascading failure', 'Grid instability', 'Major equipment failure'],
        avgResolutionTime: 180,
        affectedZones: ['ZONE_03'],
        priority: 'Critical'
    },
    {
        id: 'FAULT_004',
        type: 'Power Outage',
        severity: 'Medium',
        title: 'Intermittent outages in Residential Sector South',
        description: 'Frequent tripping reported in Zone 04. Power restored but keeps failing.',
        typicalCauses: ['Load fluctuations', 'Weak grid connection', 'Aging infrastructure'],
        avgResolutionTime: 75,
        affectedZones: ['ZONE_04'],
        priority: 'Medium'
    },
    
    // Low Voltage Scenarios
    {
        id: 'FAULT_005',
        type: 'Low Voltage',
        severity: 'High',
        title: 'Voltage drop in Commercial Hub West',
        description: 'Voltage readings show 180V instead of 220V. Equipment may be damaged.',
        typicalCauses: ['Overloaded transformer', 'Long feeder line', 'Voltage regulator failure'],
        avgResolutionTime: 60,
        affectedZones: ['ZONE_05'],
        priority: 'High'
    },
    {
        id: 'FAULT_006',
        type: 'Low Voltage',
        severity: 'Medium',
        title: 'Voltage sag in Mixed Residential-Commercial',
        description: 'Voltage drops to 190V during peak hours (6-9 PM).',
        typicalCauses: ['Peak load demand', 'Insufficient transformer capacity'],
        avgResolutionTime: 45,
        affectedZones: ['ZONE_06'],
        priority: 'Medium'
    },
    {
        id: 'FAULT_007',
        type: 'Low Voltage',
        severity: 'High',
        title: 'Critical voltage drop in Hospital District',
        description: 'Hospital reports voltage at 170V. Medical equipment at risk.',
        typicalCauses: ['Transformer overload', 'Feeder capacity exceeded'],
        avgResolutionTime: 30,
        affectedZones: ['ZONE_09'],
        priority: 'Critical'
    },
    
    // Overload Scenarios
    {
        id: 'FAULT_008',
        type: 'Overload',
        severity: 'High',
        title: 'Transformer T-301A overloaded in Industrial Complex',
        description: 'Transformer operating at 115% capacity. Risk of failure imminent.',
        typicalCauses: ['Increased industrial demand', 'Insufficient capacity planning'],
        avgResolutionTime: 90,
        affectedZones: ['ZONE_03'],
        priority: 'High'
    },
    {
        id: 'FAULT_009',
        type: 'Overload',
        severity: 'Medium',
        title: 'Feeder overload in Tech Park Area',
        description: 'Feeder F-701 carrying 110% rated load during business hours.',
        typicalCauses: ['Rapid growth in tech facilities', 'Peak demand surge'],
        avgResolutionTime: 60,
        affectedZones: ['ZONE_07'],
        priority: 'Medium'
    },
    {
        id: 'FAULT_010',
        type: 'Overload',
        severity: 'High',
        title: 'Substation SS-101 overloaded',
        description: 'CBD substation operating beyond safe limits. Multiple transformers affected.',
        typicalCauses: ['Commercial peak demand', 'Insufficient infrastructure'],
        avgResolutionTime: 120,
        affectedZones: ['ZONE_01'],
        priority: 'Critical'
    },
    
    // Equipment Failure Scenarios
    {
        id: 'FAULT_011',
        type: 'Equipment Failure',
        severity: 'Critical',
        title: 'Transformer T-101B failure in CBD',
        description: 'Transformer T-101B tripped. Oil leak detected. Requires immediate replacement.',
        typicalCauses: ['Aging equipment', 'Overload damage', 'Manufacturing defect'],
        avgResolutionTime: 240,
        affectedZones: ['ZONE_01'],
        priority: 'Critical'
    },
    {
        id: 'FAULT_012',
        type: 'Equipment Failure',
        severity: 'High',
        title: 'Circuit breaker malfunction in Residential North',
        description: 'Circuit breaker at SS-201 not responding to commands. Manual intervention required.',
        typicalCauses: ['Mechanical failure', 'Control system fault', 'Wear and tear'],
        avgResolutionTime: 90,
        affectedZones: ['ZONE_02'],
        priority: 'High'
    },
    {
        id: 'FAULT_013',
        type: 'Equipment Failure',
        severity: 'Medium',
        title: 'Voltage regulator failure in Commercial Hub',
        description: 'Voltage regulator at SS-501 failed. Manual voltage control needed.',
        typicalCauses: ['Component failure', 'Environmental damage'],
        avgResolutionTime: 75,
        affectedZones: ['ZONE_05'],
        priority: 'Medium'
    },
    {
        id: 'FAULT_014',
        type: 'Equipment Failure',
        severity: 'High',
        title: 'Feeder line insulator failure',
        description: 'Insulator breakdown on feeder F-302 in Industrial Complex. Risk of line fault.',
        typicalCauses: ['Weather damage', 'Aging infrastructure', 'Contamination'],
        avgResolutionTime: 60,
        affectedZones: ['ZONE_03'],
        priority: 'High'
    },
    
    // Phase Imbalance Scenarios
    {
        id: 'FAULT_015',
        type: 'Phase Imbalance',
        severity: 'Medium',
        title: 'Phase imbalance detected in Residential South',
        description: 'Phase A carrying 80% load, Phase B at 120%, Phase C at 100%. Unbalanced distribution.',
        typicalCauses: ['Uneven load distribution', 'Single-phase overload'],
        avgResolutionTime: 45,
        affectedZones: ['ZONE_04'],
        priority: 'Medium'
    },
    {
        id: 'FAULT_016',
        type: 'Phase Imbalance',
        severity: 'High',
        title: 'Severe phase imbalance in High-Density Residential',
        description: 'Phase imbalance exceeds 15%. Risk of equipment damage and power quality issues.',
        typicalCauses: ['Faulty load balancing', 'Single-phase heavy loads'],
        avgResolutionTime: 60,
        affectedZones: ['ZONE_12'],
        priority: 'High'
    },
    {
        id: 'FAULT_017',
        type: 'Phase Imbalance',
        severity: 'Medium',
        title: 'Phase imbalance in Educational Campus',
        description: 'Moderate imbalance detected during peak hours affecting power quality.',
        typicalCauses: ['Uneven campus load distribution'],
        avgResolutionTime: 50,
        affectedZones: ['ZONE_10'],
        priority: 'Medium'
    },
    
    // Safety Issues
    {
        id: 'FAULT_018',
        type: 'Safety Issue',
        severity: 'Critical',
        title: 'Downed power line in Suburban Residential',
        description: 'Power line downed due to tree fall. Safety hazard. Area must be cordoned off.',
        typicalCauses: ['Weather event', 'Tree contact', 'Structural failure'],
        avgResolutionTime: 120,
        affectedZones: ['ZONE_08'],
        priority: 'Critical'
    },
    {
        id: 'FAULT_019',
        type: 'Safety Issue',
        severity: 'High',
        title: 'Exposed electrical equipment in Warehouse District',
        description: 'Electrical panel exposed to weather. Risk of electrocution and equipment damage.',
        typicalCauses: ['Vandalism', 'Weather damage', 'Poor maintenance'],
        avgResolutionTime: 90,
        affectedZones: ['ZONE_11'],
        priority: 'High'
    },
    {
        id: 'FAULT_020',
        type: 'Safety Issue',
        severity: 'Critical',
        title: 'Smoke detected at substation SS-901',
        description: 'Smoke and burning smell reported at Hospital District substation. Fire risk.',
        typicalCauses: ['Equipment overheating', 'Short circuit', 'Insulation failure'],
        avgResolutionTime: 45,
        affectedZones: ['ZONE_09'],
        priority: 'Critical'
    },
    
    // Frequent Tripping
    {
        id: 'FAULT_021',
        type: 'Frequent Tripping',
        severity: 'High',
        title: 'Frequent circuit breaker trips in Tech Park',
        description: 'Circuit breaker trips multiple times daily. Power restored but unstable.',
        typicalCauses: ['Overload conditions', 'Faulty protection system', 'Intermittent short circuit'],
        avgResolutionTime: 105,
        affectedZones: ['ZONE_07'],
        priority: 'High'
    },
    {
        id: 'FAULT_022',
        type: 'Frequent Tripping',
        severity: 'Medium',
        title: 'Recurring trips in Mixed Residential-Commercial',
        description: 'Feeder F-601 trips 3-4 times per week during evening hours.',
        typicalCauses: ['Peak load spikes', 'Aging protection equipment'],
        avgResolutionTime: 75,
        affectedZones: ['ZONE_06'],
        priority: 'Medium'
    },
    {
        id: 'FAULT_023',
        type: 'Frequent Tripping',
        severity: 'High',
        title: 'Transformer T-1201A frequent trips',
        description: 'Transformer protection relay activates repeatedly. Load shedding may be required.',
        typicalCauses: ['Overload', 'Internal fault', 'Protection misconfiguration'],
        avgResolutionTime: 90,
        affectedZones: ['ZONE_12'],
        priority: 'High'
    },
    
    // Power Quality Issues
    {
        id: 'FAULT_024',
        type: 'Power Quality',
        severity: 'Medium',
        title: 'Harmonic distortion in Industrial Complex',
        description: 'High harmonic content detected. Affecting sensitive industrial equipment.',
        typicalCauses: ['Non-linear loads', 'Inverter-based equipment'],
        avgResolutionTime: 60,
        affectedZones: ['ZONE_03'],
        priority: 'Medium'
    },
    {
        id: 'FAULT_025',
        type: 'Power Quality',
        severity: 'Low',
        title: 'Voltage flicker in Educational Campus',
        description: 'Minor voltage fluctuations causing light flickering. Not critical but annoying.',
        typicalCauses: ['Load variations', 'Weak grid connection'],
        avgResolutionTime: 30,
        affectedZones: ['ZONE_10'],
        priority: 'Low'
    },
    
    // Grid Instability
    {
        id: 'FAULT_026',
        type: 'Grid Instability',
        severity: 'High',
        title: 'Frequency fluctuations in CBD',
        description: 'Grid frequency varying between 49.5-50.5 Hz. Stability concerns.',
        typicalCauses: ['Load-generation imbalance', 'Grid synchronization issues'],
        avgResolutionTime: 120,
        affectedZones: ['ZONE_01'],
        priority: 'High'
    },
    {
        id: 'FAULT_027',
        type: 'Grid Instability',
        severity: 'Medium',
        title: 'Voltage instability in Industrial Complex',
        description: 'Voltage oscillating during heavy load periods. Risk of cascading failure.',
        typicalCauses: ['Reactive power deficit', 'Weak transmission link'],
        avgResolutionTime: 90,
        affectedZones: ['ZONE_03'],
        priority: 'Medium'
    },
    
    // Communication Failure
    {
        id: 'FAULT_028',
        type: 'Communication Failure',
        severity: 'Medium',
        title: 'SCADA communication lost with SS-401',
        description: 'Cannot receive real-time data from Residential Sector South substation.',
        typicalCauses: ['Communication link failure', 'Equipment malfunction'],
        avgResolutionTime: 45,
        affectedZones: ['ZONE_04'],
        priority: 'Medium'
    },
    
    // Weather Related
    {
        id: 'FAULT_029',
        type: 'Weather Related',
        severity: 'High',
        title: 'Storm damage in multiple zones',
        description: 'Heavy winds and rain causing multiple faults across zones 08, 11, and 12.',
        typicalCauses: ['Severe weather', 'Tree falls', 'Wind damage'],
        avgResolutionTime: 180,
        affectedZones: ['ZONE_08', 'ZONE_11', 'ZONE_12'],
        priority: 'High'
    },
    
    // Maintenance Required
    {
        id: 'FAULT_030',
        type: 'Maintenance Required',
        severity: 'Low',
        title: 'Preventive maintenance due for SS-601',
        description: 'Scheduled maintenance window. Minor service interruption expected.',
        typicalCauses: ['Routine maintenance', 'Equipment inspection'],
        avgResolutionTime: 60,
        affectedZones: ['ZONE_06'],
        priority: 'Low'
    }
];

// Helper functions
function getZoneById(zoneId) {
    return GRID_ZONES.find(zone => zone.id === zoneId);
}

function getFaultScenarioById(faultId) {
    return FAULT_SCENARIOS.find(fault => fault.id === faultId);
}

function getFaultsByZone(zoneId) {
    return FAULT_SCENARIOS.filter(fault => 
        fault.affectedZones.includes(zoneId)
    );
}

function getFaultsByType(faultType) {
    return FAULT_SCENARIOS.filter(fault => fault.type === faultType);
}

function getRandomFaultScenario() {
    return FAULT_SCENARIOS[Math.floor(Math.random() * FAULT_SCENARIOS.length)];
}

