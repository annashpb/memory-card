export interface Character {
	id: number;
	name: string;
	image: string;
}

export type LoadStatus = 'loading' | 'error' | 'ready';
