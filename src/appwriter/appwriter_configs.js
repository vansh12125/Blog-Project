import config from "../configs/config";
import { Client, ID, Databases, Storage, Query } from "appwrite";
import appwriteClient from "./appwriteClient";

export class AppWriterService {
  databases;
  bucket;

  constructor() {
    this.databases = new Databases(appwriteClient);
    this.bucket = new Storage(appwriteClient);
  }

  async createPost({ title, content, image, status, userId }) {
    try {
      return await this.databases.createDocument(
        config.databaseId,
        config.collectionId,
        ID.unique(),
        {
          title,
          content,
          image,
          status,
          userId,
        }
      );
    } catch (error) {
      console.error("Error in appwriter service:: createPost:: ", error);
      throw error; 
    }
  }

  async updatePost(documentId, { title, content, image, status }) {
    try {
      return await this.databases.updateDocument(
        config.databaseId,
        config.collectionId,
        documentId,
        {
          title,
          content,
          image,
          status,
        }
      );
    } catch (error) {
      console.error("Error in appwriter service:: updatePost:: ", error);
      throw error; 
    }
  }

  async deletePost(documentId) {
    try {
      await this.databases.deleteDocument(
        config.databaseId,
        config.collectionId,
        documentId
      );
      return true;
    } catch (error) {
      console.error("Error in appwriter service:: deletePost:: ", error);
      throw error; 
    }
  }

  async getPost(documentId) {
    try {
      return await this.databases.getDocument(
        config.databaseId,
        config.collectionId,
        documentId
      );
    } catch (error) {
      console.error("Error in appwriter service:: getPost:: ", error);
      throw error; 
    }
  }

  async getAllPost(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listDocuments(
        config.databaseId,
        config.collectionId,
        queries
      );
    } catch (error) {
      console.error("Error in appwriter service:: getAllPost:: ", error);
      throw error; 
    }
  }

  
  async uploadFile(file) {
    try {
      if (!file) throw new Error("No file provided");
      return await this.bucket.createFile(config.bucketId, ID.unique(), file);
    } catch (error) {
      console.error("Error in appwriter service:: uploadFile:: ", error);
      throw error; 
    }
  }

  async deleteFile(fileId) {
    try {
      if (!fileId) throw new Error("No file ID provided");
      await this.bucket.deleteFile(config.bucketId, fileId);
      return true;
    } catch (error) {
      console.error("Error in appwriter service:: deleteFile:: ", error);
      throw error; 
    }
  }

  async getFilePreview(fileId) {
    try {
      if (!fileId) return null;
      const previewUrl = this.bucket.getFileView(config.bucketId, fileId);
      console.log("Generated preview URL for ID:", fileId, previewUrl); 
      return previewUrl;
    } catch (error) {
      console.error(
        "Error in appwriter service:: getFilePreview:: fileId:",
        fileId,
        error
      ); 
      return null;
    }
  }
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
}

const service = new AppWriterService();
export default service;
