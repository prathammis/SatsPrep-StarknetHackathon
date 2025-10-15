
export interface Market {
  id: string;
  name: string;
  price: number;
  change24h: number;
}

export interface Position {
  id: string;
  market: string;
  size: number;
  leverage: number;
  direction: 'Long' | 'Short';
  entryPrice: number;
  pnl: number;
}

export interface TradePayload {
  market: string;
  size: number;
  leverage: number;
  direction: 'Long' | 'Short';
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'ai' | 'system';
}
