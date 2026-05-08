import { database } from "./appwrite";

const databaseService = {
  async listDocuments(dbid, collectionid) {
    try {
      const documents = await database.listDocuments(dbid, collectionid);
      return documents.documents || [];
    } catch (error) {
      console.error(error.message);
      return [];
    }
  },

  // create documents
  async createDocument(dbid, collectionid, data, id = null) {
    try {
      return await database.createDocument(
        dbid,
        collectionid,
        id || undefined,
        data,
      );
    } catch (error) {
      console.error("Error Creating document:", error.message);
      return {
        error: error.message,
      };
    }
  },
  async deleteDocument(dbid, collectionid, id) {
    try {
      await database.deleteDocument(dbid, collectionid, id);
      return { success: true };
    } catch (error) {
      console.error("Error Deleting documents:".error.message);
      return { error: error.message };
    }
  },

  //update document
  //
  async updateDocument(dbid, collectionid, id) {
    try {
      const response = await database.updateDocument(dbid, collectionid, id);
      return { data: response };
    } catch (error) {
      return { error: error.message };
    }
  },
};

export default databaseService;
