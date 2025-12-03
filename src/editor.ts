import { LitElement, html, css, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { HomeAssistant, fireEvent } from 'custom-card-helpers';
import { QuickInfoCardConfig, PersonConfig } from './types';

@customElement('quick-info-card-editor')
export class QuickInfoCardEditor extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config!: QuickInfoCardConfig;

  static styles = css`
    .card-config {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .form-row label {
      font-size: 0.9em;
      font-weight: 500;
      color: var(--primary-text-color);
    }

    .form-row input,
    .form-row select {
      padding: 8px 12px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      font-size: 1em;
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }

    .switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 0;
    }

    .persons-section {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 12px;
    }

    .persons-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .person-card {
      background: rgba(0, 0, 0, 0.03);
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 8px;
    }

    .person-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .person-fields {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .person-fields input {
      padding: 6px 10px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      font-size: 0.9em;
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }

    .remove-btn {
      background: #f44336;
      color: white;
      border: none;
      border-radius: 4px;
      padding: 4px 8px;
      cursor: pointer;
      font-size: 0.8em;
    }

    .add-btn {
      background: var(--primary-color);
      color: white;
      border: none;
      border-radius: 6px;
      padding: 8px 16px;
      cursor: pointer;
      font-size: 0.9em;
    }

    .hint {
      font-size: 0.8em;
      color: var(--secondary-text-color);
      margin-top: 2px;
    }
  `;

  public setConfig(config: QuickInfoCardConfig): void {
    this._config = config;
  }

  private _valueChanged(ev: Event): void {
    if (!this._config || !this.hass) return;

    const target = ev.target as HTMLInputElement;
    const configKey = target.dataset.key as keyof QuickInfoCardConfig;

    if (!configKey) return;

    let value: string | number | boolean = target.value;
    if (target.type === 'checkbox') {
      value = target.checked;
    } else if (target.type === 'number') {
      value = parseInt(target.value, 10);
    }

    const newConfig = {
      ...this._config,
      [configKey]: value,
    };

    fireEvent(this, 'config-changed', { config: newConfig });
  }

  private _personChanged(ev: Event, index: number, field: keyof PersonConfig): void {
    if (!this._config) return;

    const target = ev.target as HTMLInputElement;
    const persons = [...this._config.persons];
    persons[index] = {
      ...persons[index],
      [field]: target.value,
    };

    const newConfig = {
      ...this._config,
      persons,
    };

    fireEvent(this, 'config-changed', { config: newConfig });
  }

  private _addPerson(): void {
    if (!this._config) return;

    const persons = [
      ...this._config.persons,
      {
        entity: '',
        name: '',
        proximity_distance: '',
        proximity_direction: '',
      },
    ];

    const newConfig = {
      ...this._config,
      persons,
    };

    fireEvent(this, 'config-changed', { config: newConfig });
  }

  private _removePerson(index: number): void {
    if (!this._config) return;

    const persons = this._config.persons.filter((_, i) => i !== index);

    const newConfig = {
      ...this._config,
      persons,
    };

    fireEvent(this, 'config-changed', { config: newConfig });
  }

  private _renderPersonCard(person: PersonConfig, index: number): TemplateResult {
    return html`
      <div class="person-card">
        <div class="person-card-header">
          <strong>Persona ${index + 1}</strong>
          <button class="remove-btn" @click=${() => this._removePerson(index)}>
            Rimuovi
          </button>
        </div>
        <div class="person-fields">
          <input
            type="text"
            placeholder="Entity (es: person.gabriel)"
            .value=${person.entity || ''}
            @input=${(ev: Event) => this._personChanged(ev, index, 'entity')}
          />
          <input
            type="text"
            placeholder="Nome (opzionale)"
            .value=${person.name || ''}
            @input=${(ev: Event) => this._personChanged(ev, index, 'name')}
          />
          <input
            type="text"
            placeholder="Sensore distanza (es: sensor.proximity_to_casa_gabriel_distance)"
            .value=${person.proximity_distance || ''}
            @input=${(ev: Event) => this._personChanged(ev, index, 'proximity_distance')}
          />
          <input
            type="text"
            placeholder="Sensore direzione (es: sensor.proximity_to_casa_gabriel_direction_of_travel)"
            .value=${person.proximity_direction || ''}
            @input=${(ev: Event) => this._personChanged(ev, index, 'proximity_direction')}
          />
        </div>
      </div>
    `;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) {
      return html``;
    }

    return html`
      <div class="card-config">
        <div class="form-row">
          <label>Titolo</label>
          <input
            type="text"
            data-key="title"
            .value=${this._config.title || ''}
            @input=${this._valueChanged}
            placeholder="👨‍👩‍👧‍👦 Famiglia"
          />
        </div>

        <div class="persons-section">
          <div class="persons-header">
            <strong>Persone</strong>
            <button class="add-btn" @click=${this._addPerson}>+ Aggiungi</button>
          </div>
          ${this._config.persons?.map((person, index) =>
            this._renderPersonCard(person, index)
          )}
        </div>

        <div class="switch-row">
          <label>Mostra eventi recenti</label>
          <input
            type="checkbox"
            data-key="show_events"
            ?checked=${this._config.show_events !== false}
            @change=${this._valueChanged}
          />
        </div>

        <div class="form-row">
          <label>Numero massimo eventi</label>
          <input
            type="number"
            data-key="max_events"
            min="1"
            max="10"
            .value=${String(this._config.max_events || 5)}
            @input=${this._valueChanged}
          />
        </div>

        <div class="switch-row">
          <label>Modalità compatta (solo persone)</label>
          <input
            type="checkbox"
            data-key="compact"
            ?checked=${this._config.compact || false}
            @change=${this._valueChanged}
          />
        </div>
      </div>
    `;
  }
}
