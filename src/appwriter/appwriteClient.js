import config from "../configs/config"; 
import { Client } from "appwrite";

const client = new Client();


client
  .setEndpoint(config.appwriteUrl)
  .setProject(config.projectId);

export default client;