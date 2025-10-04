import config from "../configs/config";
import { Account, ID } from "appwrite";
import appwriteClient from "./appwriteClient"

export class AuthServices {
  account;

  constructor() {
    this.account = new Account(appwriteClient); 
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      const session = await this.account.createEmailPasswordSession(
        email,
        password
      );
      const user = await this.account.get();
      return { session, user };
    } catch (error) {
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      const user= await this.account.get();
      console.log('Current user fetched:', user);
      return user;
      
    } catch (error) {
      if (error.code === 401) {
        console.log("No user logged in");
      } else {
        console.log("AppWrite Service Error at getCurrentUser: ", error);
      }
    }
    return null;
  }

  async logout() {
    try {
      await this.account.deleteSession("current");
      console.log('Logged out successfully');
    } catch (error) {
      console.log("AppWrite Service Error at logout: ", error);
    }
  }
}

const authService = new AuthServices();
export default authService;
