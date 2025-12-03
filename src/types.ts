export interface PersonConfig {
  entity: string; // person.gabriel
  name?: string; // Override display name
  proximity_distance?: string; // sensor.proximity_to_casa_gabriel_distance
  proximity_direction?: string; // sensor.proximity_to_casa_gabriel_direction_of_travel
}

export interface QuickInfoCardConfig {
  type: string;
  title?: string;
  persons: PersonConfig[];
  home_zone?: string; // default: 'zone.home'
  show_events?: boolean; // default: true
  max_events?: number; // default: 5
  compact?: boolean; // default: false
}

export interface PersonState {
  name: string;
  state: string; // home, not_home, zone name
  distance: number | null; // meters
  direction: string | null; // towards, away_from, stationary
  lastChanged: Date;
  entityPicture?: string;
}

export interface PresenceEvent {
  person: string;
  type: 'arrived' | 'left' | 'zone_enter' | 'zone_leave';
  location: string;
  time: Date;
  emoji: string;
  message: string;
}
