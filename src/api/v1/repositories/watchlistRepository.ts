import { Watchlist } from "../models/interfaces";
import { db } from "../../../config/firebaseConfig";

export const getAllWatchlist = async (): Promise<Watchlist[]> => {
    const snapshot = await db.collection("watchlist").get();
    const watchlist: Watchlist[] = [];

    snapshot.forEach((doc) => {
        watchlist.push({
            ...doc.data(),
            id: doc.id
        } as Watchlist);
    });
    return watchlist;
};

export const getWatchlistById = async (id: string): Promise<Watchlist | null> => {
    const doc = await db.collection("watchlist").doc(id).get();
    if (!doc.exists) {
        return null;
    }
    return {
        ...doc.data(),
        id: doc.id
    } as Watchlist;
};

export const createWatchlist = async (watchlist: Watchlist): Promise<Watchlist> => {
    const docRef = await db.collection("watchlist").add(watchlist);
    return {
        ...watchlist,
        id: docRef.id
    } as Watchlist;
};