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

export const updateWatchlist = async (id: string, watchlist: Watchlist): Promise<Watchlist | null> => {
    const docRef = db.collection("watchlist").doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    await docRef.update({...watchlist});
    const updatedDoc = await docRef.get();
    return {
        ...updatedDoc.data(),
        id: updatedDoc.id
    } as Watchlist;
};

export const deleteWatchlist = async (id: string): Promise<boolean> => {
    const docRef = db.collection("watchlist").doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
        return false;
    }
    await docRef.delete();
    return true;
};