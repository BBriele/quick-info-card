import { LitElement, html, nothing, PropertyValues, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, LovelaceCardEditor } from 'custom-card-helpers';

import {
  QuickInfoCardConfig,
  PersonConfig,
  PersonState,
  PresenceEvent,
} from './types';
import {
  formatDuration,
  formatTime,
  getStateEmoji,
  getPersonMessage,
} from './utils';
import { cardStyles } from './styles';

// Register the card
declare global {
  interface HTMLElementTagNameMap {
    'quick-info-card': QuickInfoCard;
    'quick-info-card-editor': LovelaceCardEditor;
  }
  interface Window {
    customCards?: Array<{ type: string; name: string; description: string }>;
  }
}

@customElement('quick-info-card')
export class QuickInfoCard extends LitElement {
  static styles = cardStyles;

  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: QuickInfoCardConfig;
  @state() private _events: PresenceEvent[] = [];
  @state() private _previousStates: Map<string, string> = new Map();

  public static getConfigElement(): Promise<LovelaceCardEditor> {
    import('./editor');
    return Promise.resolve(
      document.createElement('quick-info-card-editor') as LovelaceCardEditor
    );
  }

  public static getStubConfig(): Partial<QuickInfoCardConfig> {
    return {
      type: 'custom:quick-info-card',
      title: '👨‍👩‍👧‍👦 Famiglia',
      persons: [],
      show_events: true,
      max_events: 5,
    };
  }

  public setConfig(config: QuickInfoCardConfig): void {
    if (!config.persons || !Array.isArray(config.persons)) {
      throw new Error('Devi specificare almeno una persona nella configurazione');
    }

    this._config = {
      home_zone: 'zone.home',
      show_events: true,
      max_events: 5,
      compact: false,
      ...config,
    };
  }

  protected updated(changedProps: PropertyValues): void {
    super.updated(changedProps);

    if (changedProps.has('hass') && this.hass) {
      this._detectStateChanges();
    }
  }

  private _detectStateChanges(): void {
    if (!this._config?.persons) return;

    for (const personConfig of this._config.persons) {
      const entityId = personConfig.entity;
      const currentState = this.hass.states[entityId]?.state;
      const previousState = this._previousStates.get(entityId);

      if (previousState !== undefined && previousState !== currentState) {
        this._addEvent(personConfig, previousState, currentState);
      }

      if (currentState !== undefined) {
        this._previousStates.set(entityId, currentState);
      }
    }
  }

  private _addEvent(
    personConfig: PersonConfig,
    previousState: string,
    currentState: string
  ): void {
    const name = personConfig.name || this._getEntityName(personConfig.entity);
    const now = new Date();
    let event: PresenceEvent;

    if (currentState === 'home') {
      event = {
        person: name,
        type: 'arrived',
        location: 'casa',
        time: now,
        emoji: '🚪',
        message: `${name} è arrivato a casa`,
      };
    } else if (previousState === 'home') {
      event = {
        person: name,
        type: 'left',
        location: 'casa',
        time: now,
        emoji: '👋',
        message: `${name} è uscito`,
      };
    } else if (currentState !== 'not_home') {
      event = {
        person: name,
        type: 'zone_enter',
        location: currentState,
        time: now,
        emoji: '📍',
        message: `${name} è arrivato a ${currentState}`,
      };
    } else {
      event = {
        person: name,
        type: 'zone_leave',
        location: previousState,
        time: now,
        emoji: '🚶',
        message: `${name} ha lasciato ${previousState}`,
      };
    }

    this._events = [event, ...this._events].slice(
      0,
      this._config.max_events || 5
    );
    this.requestUpdate();
  }

  private _getEntityName(entityId: string): string {
    const state = this.hass.states[entityId];
    if (state?.attributes?.friendly_name) {
      return state.attributes.friendly_name;
    }
    return entityId.split('.')[1] || entityId;
  }

  private _getPersonState(personConfig: PersonConfig): PersonState | null {
    const entity = this.hass.states[personConfig.entity];
    if (!entity) return null;

    const distanceEntity = personConfig.proximity_distance
      ? this.hass.states[personConfig.proximity_distance]
      : null;
    const directionEntity = personConfig.proximity_direction
      ? this.hass.states[personConfig.proximity_direction]
      : null;

    return {
      name: personConfig.name || entity.attributes.friendly_name || personConfig.entity,
      state: entity.state,
      distance: distanceEntity ? parseFloat(distanceEntity.state) : null,
      direction: directionEntity?.state || null,
      lastChanged: new Date(entity.last_changed),
      entityPicture: entity.attributes.entity_picture,
    };
  }

  private _renderPersonAvatar(person: PersonState): TemplateResult {
    if (person.entityPicture) {
      return html`<img src="${person.entityPicture}" alt="${person.name}" />`;
    }
    return html`${person.name.charAt(0).toUpperCase()}`;
  }

  private _getPersonClass(person: PersonState): string {
    if (person.state === 'home') return 'home';
    if (person.direction === 'towards') return 'towards';
    return 'away';
  }

  private _renderPerson(personConfig: PersonConfig): TemplateResult | typeof nothing {
    const person = this._getPersonState(personConfig);
    if (!person) return nothing;

    const emoji = getStateEmoji(person.state, person.direction);
    const message = getPersonMessage(person);
    const itemClass = this._getPersonClass(person);

    return html`
      <div class="person-item ${itemClass}">
        <div class="person-avatar">${this._renderPersonAvatar(person)}</div>
        <div class="person-info">
          <div class="person-name">
            <span class="status-emoji">${emoji}</span>
            ${person.name}
          </div>
          <div class="person-status">${message}</div>
        </div>
      </div>
    `;
  }

  private _renderEvent(event: PresenceEvent): TemplateResult {
    const timeAgo = formatDuration(event.time);
    const timeStr = formatTime(event.time);

    return html`
      <div class="event-item">
        <span class="event-emoji">${event.emoji}</span>
        <div class="event-content">
          <div class="event-message">${event.message}</div>
          <div class="event-time">${timeAgo} · ${timeStr}</div>
        </div>
      </div>
    `;
  }

  private _renderEvents(): TemplateResult {
    if (this._events.length === 0) {
      return html`
        <div class="empty-state">Nessun evento recente</div>
      `;
    }

    return html`
      ${this._events.map((event) => this._renderEvent(event))}
    `;
  }

  protected render(): TemplateResult {
    if (!this._config || !this.hass) {
      return html``;
    }

    const showEvents = this._config.show_events !== false;
    const compact = this._config.compact || false;

    return html`
      <ha-card>
        ${this._config.title
          ? html`<div class="card-header">${this._config.title}</div>`
          : nothing}

        <div class="card-content ${compact ? 'compact' : ''}">
          <div class="section">
            <div class="section-title">👥 Persone</div>
            ${this._config.persons.map((p) => this._renderPerson(p))}
          </div>

          ${showEvents && !compact
            ? html`
                <div class="section">
                  <div class="section-title">📋 Attività recenti</div>
                  ${this._renderEvents()}
                </div>
              `
            : nothing}
        </div>
      </ha-card>
    `;
  }

  public getCardSize(): number {
    return 3;
  }
}

// Register with Home Assistant
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'quick-info-card',
  name: 'Quick Info Card',
  description: 'Una card per visualizzare la presenza familiare con messaggi human-friendly',
});

console.info(
  '%c QUICK-INFO-CARD %c v1.0.0 ',
  'color: white; background: #03a9f4; font-weight: bold;',
  'color: #03a9f4; background: white; font-weight: bold;'
);
