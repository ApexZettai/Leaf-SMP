
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Updates API
  app.get(api.updates.list.path, async (req, res) => {
    try {
      const updates = await storage.getUpdates();
      res.json(updates);
    } catch (error) {
      console.error("Error fetching updates:", error);
      res.status(500).json({ message: "Failed to fetch updates" });
    }
  });

  app.post(api.updates.create.path, async (req, res) => {
    try {
      const body = api.updates.create.input.parse(req.body);
      
      // Check password
      if (body.password !== "SleepingAndSilentArePros") {
        return res.status(401).json({ message: "Invalid password" });
      }

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...updateData } = body;
      const update = await storage.createUpdate(updateData);
      res.status(201).json(update);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      console.error("Error creating update:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Minecraft Server Status Proxy
  app.get(api.status.get.path, async (req, res) => {
    try {
      const response = await fetch("https://api.mcstatus.io/v2/status/java/play.leafsmp.space");
      
      if (!response.ok) {
        throw new Error(`Failed to fetch server status: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      res.json({
        online: data.online,
        players: {
          online: data.players?.online || 0,
          max: data.players?.max || 0,
        },
        version: data.version?.name_clean || data.version?.name,
        motd: data.motd?.clean,
      });
    } catch (error) {
      console.error("Error fetching MC status:", error);
      // Fallback response for offline/error
      res.json({
        online: false,
        players: { online: 0, max: 0 },
        motd: "Could not fetch status"
      });
    }
  });

  return httpServer;
}
