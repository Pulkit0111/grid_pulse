#!/usr/bin/env python3
"""
GridPulse - Interactive Map Generator
Generates an interactive Folium map with grid zones and markers
"""

import folium
from folium import plugins
import json
import os

# Grid zones data (matching grid-data.js)
GRID_ZONES = [
    {'id': 'ZONE_01', 'name': 'Central Business District', 'lat': 28.6139, 'lon': 77.2090, 'priority': 'Critical'},
    {'id': 'ZONE_02', 'name': 'Residential Sector North', 'lat': 28.6500, 'lon': 77.1900, 'priority': 'High'},
    {'id': 'ZONE_03', 'name': 'Industrial Complex East', 'lat': 28.6200, 'lon': 77.2500, 'priority': 'Critical'},
    {'id': 'ZONE_04', 'name': 'Residential Sector South', 'lat': 28.5800, 'lon': 77.2100, 'priority': 'High'},
    {'id': 'ZONE_05', 'name': 'Commercial Hub West', 'lat': 28.6100, 'lon': 77.1700, 'priority': 'High'},
    {'id': 'ZONE_06', 'name': 'Mixed Residential-Commercial', 'lat': 28.6400, 'lon': 77.2200, 'priority': 'Medium'},
    {'id': 'ZONE_07', 'name': 'Tech Park Area', 'lat': 28.6000, 'lon': 77.2300, 'priority': 'High'},
    {'id': 'ZONE_08', 'name': 'Suburban Residential', 'lat': 28.6700, 'lon': 77.2000, 'priority': 'Medium'},
    {'id': 'ZONE_09', 'name': 'Hospital & Medical District', 'lat': 28.5900, 'lon': 77.1900, 'priority': 'Critical'},
    {'id': 'ZONE_10', 'name': 'Educational Campus', 'lat': 28.6300, 'lon': 77.2400, 'priority': 'High'},
    {'id': 'ZONE_11', 'name': 'Warehouse District', 'lat': 28.5700, 'lon': 77.2300, 'priority': 'Medium'},
    {'id': 'ZONE_12', 'name': 'High-Density Residential', 'lat': 28.6600, 'lon': 77.1800, 'priority': 'High'},
]

# Color mapping based on priority
PRIORITY_COLORS = {
    'Critical': 'red',
    'High': 'orange',
    'Medium': 'yellow',
    'Low': 'green'
}

def create_map():
    """Create interactive Folium map with grid zones"""
    
    # Center map on Delhi (or adjust to your preferred location)
    center_lat = 28.6139
    center_lon = 77.2090
    
    # Create base map with natural Google Maps-like style
    m = folium.Map(
        location=[center_lat, center_lon],
        zoom_start=11,
        tiles='OpenStreetMap'  # Natural colored map tiles
    )
    
    # Add alternative tile layers (but keep OpenStreetMap as default)
    folium.TileLayer('CartoDB positron', name='Light Mode').add_to(m)
    
    # Create feature groups for different zone types
    critical_zones = folium.FeatureGroup(name='Critical Zones')
    high_zones = folium.FeatureGroup(name='High Priority Zones')
    medium_zones = folium.FeatureGroup(name='Medium Priority Zones')
    
    # Add markers for each zone
    for zone in GRID_ZONES:
        priority = zone.get('priority', 'Medium')
        color = PRIORITY_COLORS.get(priority, 'blue')
        
        # Create popup content
        popup_html = f"""
        <div style="font-family: Arial, sans-serif; min-width: 200px;">
            <h4 style="margin: 0 0 10px 0; color: #1f2937;">{zone['name']}</h4>
            <p style="margin: 5px 0;"><strong>Zone ID:</strong> {zone['id']}</p>
            <p style="margin: 5px 0;"><strong>Priority:</strong> <span style="color: {color};">{priority}</span></p>
            <button onclick="reportFault('{zone['id']}')" 
                    style="margin-top: 10px; padding: 8px 16px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer;">
                Report Fault
            </button>
        </div>
        """
        
        # Create popup first
        popup = folium.Popup(popup_html, max_width=300, min_width=200)
        
        # Create circle marker with zone area (larger radius for easier clicking)
        marker = folium.CircleMarker(
            location=[zone['lat'], zone['lon']],
            radius=25,
            popup=popup,  # Bind popup directly
            tooltip=f"{zone['name']} ({zone['id']}) - Click to report fault",
            color=color,
            fillColor=color,
            fillOpacity=0.7,
            weight=3
        )
        marker.add_to(m)
        
        # Add to appropriate feature group
        if priority == 'Critical':
            critical_zones.add_child(
                folium.CircleMarker(
                    location=[zone['lat'], zone['lon']],
                    radius=25,
                    color=color,
                    fillColor=color,
                    fillOpacity=0.7,
                    weight=3
                )
            )
        elif priority == 'High':
            high_zones.add_child(
                folium.CircleMarker(
                    location=[zone['lat'], zone['lon']],
                    radius=25,
                    color=color,
                    fillColor=color,
                    fillOpacity=0.7,
                    weight=3
                )
            )
        else:
            medium_zones.add_child(
                folium.CircleMarker(
                    location=[zone['lat'], zone['lon']],
                    radius=25,
                    color=color,
                    fillColor=color,
                    fillOpacity=0.7,
                    weight=3
                )
            )
    
    # Add feature groups to map
    critical_zones.add_to(m)
    high_zones.add_to(m)
    medium_zones.add_to(m)
    
    # Add layer control
    folium.LayerControl().add_to(m)
    
    # Add legend
    legend_html = '''
    <div style="position: fixed; 
                bottom: 50px; right: 50px; width: 200px; height: 150px; 
                background-color: white; border:2px solid grey; z-index:9999; 
                font-size:14px; padding: 10px; border-radius: 5px; box-shadow: 0 0 15px rgba(0,0,0,0.2);">
    <h4 style="margin-top: 0;">Zone Priority</h4>
    <p><span style="color: red;">●</span> Critical</p>
    <p><span style="color: orange;">●</span> High</p>
    <p><span style="color: yellow;">●</span> Medium</p>
    <p><span style="color: green;">●</span> Low</p>
    </div>
    '''
    m.get_root().html.add_child(folium.Element(legend_html))
    
    # Add JavaScript for parent window communication
    js_code = '''
    <script>
    // Function to communicate with parent window
    function reportFault(zoneId) {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({
                type: 'ZONE_CLICK',
                zoneId: zoneId
            }, '*');
        }
    }
    
    // Listen for status updates from parent
    window.addEventListener('message', function(event) {
        if (event.data.type === 'UPDATE_ZONE_STATUS') {
            updateZoneStatus(event.data.zoneId, event.data.status);
        }
    });
    
    function updateZoneStatus(zoneId, status) {
        // Update marker color based on status
        // This would require storing marker references
        console.log('Updating zone', zoneId, 'to status', status);
    }
    </script>
    '''
    m.get_root().html.add_child(folium.Element(js_code))
    
    return m

def main():
    """Generate and save map"""
    # Create assets directory if it doesn't exist
    os.makedirs('assets', exist_ok=True)
    
    # Generate map
    print("Generating interactive map...")
    m = create_map()
    
    # Save map
    map_path = 'assets/map.html'
    m.save(map_path)
    print(f"Map saved to {map_path}")
    
    # Also save as index for direct viewing
    print("Map generation complete!")

if __name__ == '__main__':
    main()

