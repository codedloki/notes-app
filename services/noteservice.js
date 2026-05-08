import databaseService from "./service";
import { ID } from "react-native-appwrite";

const dbId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const collectionId = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID;

const noteService = {
  async getNotes() {
    const notes = await databaseService.listDocuments(dbId, collectionId);

    if (notes.error) {
      return { error: notes.error };
    }
    return { data: notes || [] };
  },

  async addNote(text) {
    if (!text) {
      return {
        error: "Note cannot be empty",
      };
    }

    const data = {
      text: text,
    };

    const response = await databaseService.createDocument(
      dbId,
      collectionId,
      data,
      ID.unique(),
    );

    if (response?.error) {
      return response.error;
    }

    return { data: response };
  },

  async deleteNote(id) {
    try {
      const response = await databaseService.deleteDocument(
        dbId,
        collectionId,
        id,
      );
      return { success: true };
    } catch (error) {
      return { error: error.message };
    }
  },

  async updateNote(id) {
    try {
      const response = await databaseService.updateDocument(
        dbId,
        collectionId,
        id,
      );
      return { data: response };
    } catch (error) {
      return { error: error.message };
    }
  },
};

export default noteService;
