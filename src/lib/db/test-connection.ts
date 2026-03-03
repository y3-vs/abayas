import "reflect-metadata"
import { AppDataSource } from "./data-source"

async function testConnection() {
    try {
        console.log("Initializing data source...")
        await AppDataSource.initialize()
        console.log("Data source initialized successfully!")
        
        const isInitialized = AppDataSource.isInitialized
        console.log(`Is Initialized: ${isInitialized}`)
        
        await AppDataSource.destroy()
        console.log("Data source destroyed.")
        process.exit(0)
    } catch (error) {
        console.error("Error during data source initialization:", error)
        process.exit(1)
    }
}

testConnection()
