
import { storage } from "./storage";

async function seed() {
  const existingUpdates = await storage.getUpdates();
  if (existingUpdates.length === 0) {
    console.log("Seeding updates...");
    await storage.createUpdate({
      title: "Welcome to Leaf SMP!",
      content: "We are excited to announce the launch of our new server. Join us at play.leafsmp.space for an amazing survival experience!",
    });
    await storage.createUpdate({
      title: "Season 1 Begins",
      content: "Season 1 features a brand new map, custom enchants, and a revamped economy system. Check out the store for new ranks!",
    });
    console.log("Seeding complete.");
  } else {
    console.log("Updates already exist, skipping seed.");
  }
}

seed().catch(console.error);
