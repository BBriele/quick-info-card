import { PersonState } from './types';

export function formatDistance(meters: number | null): string {
  if (meters === null || meters === undefined) return '';
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

export function formatDuration(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'adesso';
  if (diffMins < 60) return `${diffMins} min`;
  if (diffHours < 24) return `${diffHours}h`;
  return `${diffDays}g`;
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getDirectionEmoji(direction: string | null): string {
  switch (direction) {
    case 'towards':
      return '🏠←';
    case 'away_from':
      return '→🚗';
    case 'stationary':
      return '📍';
    default:
      return '';
  }
}

export function getStateEmoji(state: string, direction: string | null): string {
  if (state === 'home') return '🏠';
  if (direction === 'towards') return '🚗';
  if (direction === 'away_from') return '🚶';
  return '📍';
}

export function getPersonMessage(person: PersonState): string {
  const duration = formatDuration(person.lastChanged);

  if (person.state === 'home') {
    if (duration === 'adesso') {
      return 'appena arrivato';
    }
    return `a casa da ${duration}`;
  }

  // Not home
  const distance = formatDistance(person.distance);
  const parts: string[] = [];

  if (person.state !== 'not_home') {
    // In a named zone
    parts.push(person.state);
  } else if (distance) {
    parts.push(distance);
  }

  if (person.direction === 'towards') {
    parts.push('verso casa');
  } else if (person.direction === 'away_from') {
    parts.push('in allontanamento');
  }

  if (duration !== 'adesso') {
    parts.push(`da ${duration}`);
  }

  return parts.join(' · ') || 'fuori casa';
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
