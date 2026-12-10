export interface Movie {
    id?: string;
    title: string;
    releaseYear: number;
    genre: string;
    description: string;
    director: string;
}

export interface Watchlist {
    id?: string;
    userId: string;
    movieId: string;
    status: string;
    dateAdded: string;
}

export interface Review {
    id?: string;
    userId: string;
    movieId: string;
    rating: number;
    comment: string;
    datePosted: string;
}

export interface MovieFilters {
    genre?: string;
    releaseYear?: number;
    sortBy?: string;
    sortOrder?: string;
}

export interface WatchlistResponse extends Watchlist {
    movieTitle: string | null;
}

export interface ReviewResponse extends Review {
    movieTitle: string | null;
}