import { css } from 'lit';

export const cardStyles = css`
  :host {
    --qic-primary-color: var(--primary-color, #03a9f4);
    --qic-text-primary: var(--primary-text-color, #212121);
    --qic-text-secondary: var(--secondary-text-color, #727272);
    --qic-background: var(--card-background-color, #fff);
    --qic-divider: var(--divider-color, rgba(0, 0, 0, 0.12));
    --qic-home-color: #4caf50;
    --qic-away-color: #ff9800;
    --qic-towards-color: #2196f3;
  }

  ha-card {
    padding: 16px;
    background: var(--qic-background);
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
    font-size: 1.1em;
    font-weight: 500;
    color: var(--qic-text-primary);
  }

  .card-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .card-content.compact {
    grid-template-columns: 1fr;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .section-title {
    font-size: 0.85em;
    font-weight: 500;
    color: var(--qic-text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  /* Person items */
  .person-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px;
    border-radius: 12px;
    background: rgba(0, 0, 0, 0.03);
    transition: background 0.2s ease;
  }

  .person-item:hover {
    background: rgba(0, 0, 0, 0.06);
  }

  .person-item.home {
    border-left: 3px solid var(--qic-home-color);
  }

  .person-item.away {
    border-left: 3px solid var(--qic-away-color);
  }

  .person-item.towards {
    border-left: 3px solid var(--qic-towards-color);
  }

  .person-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--qic-primary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2em;
    color: white;
    overflow: hidden;
    flex-shrink: 0;
  }

  .person-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .person-info {
    flex: 1;
    min-width: 0;
  }

  .person-name {
    font-weight: 500;
    color: var(--qic-text-primary);
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .person-status {
    font-size: 0.85em;
    color: var(--qic-text-secondary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .status-emoji {
    font-size: 1em;
  }

  /* Events */
  .event-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 6px 8px;
    font-size: 0.9em;
    border-radius: 8px;
    background: rgba(0, 0, 0, 0.02);
  }

  .event-emoji {
    font-size: 1.1em;
    flex-shrink: 0;
  }

  .event-content {
    flex: 1;
    min-width: 0;
  }

  .event-message {
    color: var(--qic-text-primary);
  }

  .event-time {
    font-size: 0.8em;
    color: var(--qic-text-secondary);
  }

  .divider {
    width: 1px;
    background: var(--qic-divider);
    align-self: stretch;
  }

  /* Empty state */
  .empty-state {
    text-align: center;
    color: var(--qic-text-secondary);
    padding: 16px;
    font-size: 0.9em;
  }

  /* Dark mode adjustments */
  :host([dark]) .person-item {
    background: rgba(255, 255, 255, 0.05);
  }

  :host([dark]) .person-item:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  :host([dark]) .event-item {
    background: rgba(255, 255, 255, 0.03);
  }

  /* Responsive */
  @media (max-width: 500px) {
    .card-content {
      grid-template-columns: 1fr;
    }

    .divider {
      display: none;
    }
  }
`;
