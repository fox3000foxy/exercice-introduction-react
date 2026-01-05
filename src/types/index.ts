// Server-related types
export interface ServerPlayers {
  online: number;
  max: number;
}

export interface ServerMotd {
  clean: string | string[];
  raw?: string | string[];
  html?: string | string[];
}

export interface ServerVersion {
  name_clean?: string;
  name_raw?: string;
}

export interface ServerData {
  address: string;
  name?: string;
  online: boolean;
  players?: ServerPlayers;
  version?: string;
  motd?: ServerMotd;
  icon?: string;
  id?: number;
}

export interface MCStatusAPIResponse {
  online: boolean;
  host?: string;
  port?: number;
  ip_address?: string;
  eula_blocked?: boolean;
  players?: ServerPlayers;
  version?: ServerVersion;
  motd?: ServerMotd;
  icon?: string;
  mods?: any[];
  software?: string;
  plugins?: any[];
}

// Component Props types
export interface ServerCardProps {
  server: ServerData;
  onRemove?: (id: number) => void;
}

export interface LoadingSpinnerProps {
  // Currently no props, but good to have for future
}
