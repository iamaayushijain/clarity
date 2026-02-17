import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { ResearchResponse } from "@/types/research";

export interface QueryHistory {
  id?: string;
  userId: string;
  query: string;
  response: ResearchResponse;
  createdAt: Timestamp | Date;
  updatedAt: Timestamp | Date;
}

const COLLECTION_NAME = "queryHistory";

/**
 * Save a new query and its response to Firestore
 */
export async function saveQueryHistory(
  userId: string,
  query: string,
  response: ResearchResponse
): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      userId,
      query,
      response,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving query history:", error);
    throw error;
  }
}

/**
 * Get all query history for a specific user
 */
export async function getUserQueryHistory(
  userId: string
): Promise<QueryHistory[]> {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );

    const querySnapshot = await getDocs(q);
    const history: QueryHistory[] = [];

    querySnapshot.forEach((doc) => {
      history.push({
        id: doc.id,
        ...doc.data(),
      } as QueryHistory);
    });

    return history;
  } catch (error) {
    console.error("Error fetching query history:", error);
    throw error;
  }
}

/**
 * Update an existing query history entry
 */
export async function updateQueryHistory(
  historyId: string,
  updates: Partial<QueryHistory>
): Promise<void> {
  try {
    const docRef = doc(db, COLLECTION_NAME, historyId);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating query history:", error);
    throw error;
  }
}

/**
 * Delete a query history entry
 */
export async function deleteQueryHistory(historyId: string): Promise<void> {
  try {
    const docRef = doc(db, COLLECTION_NAME, historyId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error deleting query history:", error);
    throw error;
  }
}

/**
 * Search query history by query text
 */
export async function searchQueryHistory(
  userId: string,
  searchTerm: string
): Promise<QueryHistory[]> {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );

    const querySnapshot = await getDocs(q);
    const history: QueryHistory[] = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data() as QueryHistory;
      if (data.query.toLowerCase().includes(searchTerm.toLowerCase())) {
        history.push({
          id: doc.id,
          ...data,
        });
      }
    });

    return history;
  } catch (error) {
    console.error("Error searching query history:", error);
    throw error;
  }
}
