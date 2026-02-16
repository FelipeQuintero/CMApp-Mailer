import { TableClient, AzureNamedKeyCredential } from "@azure/data-tables";
import { BlobServiceClient, ContainerClient } from "@azure/storage-blob";
import dotenv from "dotenv";

dotenv.config();

const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME;
const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY;
const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;

const credential = new AzureNamedKeyCredential(accountName, accountKey);

export function getTableClient(tableName) {
  return new TableClient(
    `https://${accountName}.table.core.windows.net`,
    tableName,
    credential
  );
}

export function getBlobContainerClient(containerName) {
  if (!connectionString) {
    throw new Error("AZURE_STORAGE_CONNECTION_STRING is not defined");
  }
  const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
  return blobServiceClient.getContainerClient(containerName);
}
