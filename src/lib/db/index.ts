import "reflect-metadata"
import { AppDataSource } from "./data-source"

let isInitialized = false

export async function initializeDatabase() {
  if (isInitialized && AppDataSource.isInitialized) {
    return
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize()
    }
    isInitialized = true
    console.log("Database connected successfully")
  } catch (error) {
    console.error("Failed to connect to database:", error)
    throw error
  }
}

export { AppDataSource }
