# Quick Info Card

A custom card for Home Assistant that displays family presence with human-friendly messages, emojis, and recent activity events.

## Features

- **Two-column layout**: People status on the left, recent events on the right
- **Human-friendly messages**: "Marco è a casa da 2h", "Sara a 3.2km verso casa"
- **Dynamic information**: Shows different info based on state (home/away/zone)
- **Emoji indicators**: Visual cues for presence status and direction
- **Event tracking**: Automatic detection of arrivals/departures
- **Visual config editor**: Configure the card through the UI

## Installation

### Manual

1. Download `quick-info-card.js` from the `dist` folder
2. Copy it to your Home Assistant `config/www/` folder
3. Add the resource in your Lovelace dashboard:
   - Go to Settings → Dashboards → Resources
   - Add `/local/quick-info-card.js` as JavaScript Module

### HACS (coming soon)

The card will be available through HACS once published.

## Configuration

### Example YAML

```yaml
type: custom:quick-info-card
title: 👨‍👩‍👧‍👦 Famiglia
persons:
  - entity: person.gabriel
    name: Gabriel
    proximity_distance: sensor.proximity_to_casa_gabriel_distance
    proximity_direction: sensor.proximity_to_casa_gabriel_direction_of_travel
  - entity: person.sara
    name: Sara
    proximity_distance: sensor.proximity_to_casa_sara_distance
    proximity_direction: sensor.proximity_to_casa_sara_direction_of_travel
show_events: true
max_events: 5
compact: false
```

### Options

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | - | Card title (supports emoji) |
| `persons` | array | required | List of person configurations |
| `show_events` | boolean | `true` | Show recent events column |
| `max_events` | number | `5` | Maximum events to display |
| `compact` | boolean | `false` | Single column mode (people only) |

### Person Configuration

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `entity` | string | yes | Person entity ID (e.g., `person.gabriel`) |
| `name` | string | no | Display name override |
| `proximity_distance` | string | no | Distance sensor entity |
| `proximity_direction` | string | no | Direction sensor entity |

## Display Logic

The card shows different information based on the person's state:

| State | Display |
|-------|---------|
| Home | 🏠 "a casa da 2h" |
| Away (towards) | 🚗 "3.2km · verso casa" |
| Away (stationary) | 📍 "5km · da 30min" |
| In zone | 📍 "Lavoro · da 4h" |

## Development

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Development with watch mode
npm start
```

## License

MIT
