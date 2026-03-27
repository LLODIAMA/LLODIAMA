import { Protocol } from './types';

const STORAGE_KEY = 'research_protocols';

export function getAllProtocols(): Protocol[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getProtocol(id: string): Protocol | null {
  const protocols = getAllProtocols();
  return protocols.find((p) => p.id === id) ?? null;
}

export function saveProtocol(protocol: Protocol): void {
  const protocols = getAllProtocols();
  const idx = protocols.findIndex((p) => p.id === protocol.id);
  const updated = { ...protocol, updatedAt: new Date().toISOString() };
  if (idx >= 0) {
    protocols[idx] = updated;
  } else {
    protocols.push(updated);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(protocols));
}

export function deleteProtocol(id: string): void {
  const protocols = getAllProtocols().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(protocols));
}
