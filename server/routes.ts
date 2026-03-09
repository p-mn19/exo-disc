import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Locations
  app.get(api.locations.list.path, async (req, res) => {
    const locations = await storage.getLocations();
    res.json(locations);
  });

  app.post(api.locations.create.path, async (req, res) => {
    try {
      const input = api.locations.create.input.parse(req.body);
      const location = await storage.createLocation(input);
      res.status(201).json(location);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.locations.delete.path, async (req, res) => {
    await storage.deleteLocation(Number(req.params.id));
    res.status(204).send();
  });

  // Stars
  app.get(api.stars.list.path, async (req, res) => {
    const allStars = await storage.getStars();
    res.json(allStars);
  });

  // Seed prominent stars
  await seedStars();

  return httpServer;
}

// Optional: function to seed stars if needed
export async function seedStars() {
  const existingStars = await storage.getStars();
  if (existingStars.length === 0) {
    // Seed some prominent stars just so the map isn't completely empty initially
    // RA is in hours (0-24), Dec is in degrees (-90 to 90)
    // Three.js or astronomy engine will convert RA/Dec to radians or Alt/Az
    const prominentStars = [
      { name: "Sirius", ra: 6.752, dec: -16.716, mag: -1.46, constellation: "Canis Major", hipId: 32349 },
      { name: "Canopus", ra: 6.399, dec: -52.695, mag: -0.74, constellation: "Carina", hipId: 30438 },
      { name: "Rigil Kentaurus", ra: 6.399, dec: -52.695, mag: -0.27, constellation: "Centaurus", hipId: 71683 }, // roughly
      { name: "Arcturus", ra: 14.261, dec: 19.182, mag: -0.05, constellation: "Bootes", hipId: 69673 },
      { name: "Vega", ra: 14.611, dec: 38.783, mag: 0.03, constellation: "Lyra", hipId: 91262 },
      { name: "Capella", ra: 6.399, dec: -52.695, mag: 0.08, constellation: "Auriga", hipId: 24608 },
      { name: "Rigel", ra: 5.242, dec: -8.201, mag: 0.18, constellation: "Orion", hipId: 24436 },
      { name: "Procyon", ra: 5.278, dec: 45.998, mag: 0.40, constellation: "Auriga", hipId: 37279 },
      { name: "Achernar", ra: 5.238, dec: -57.236, mag: 0.45, constellation: "Eridanus", hipId: 7588 },
      { name: "Betelgeuse", ra: 5.919, dec: 7.407, mag: 0.45, constellation: "Orion", hipId: 27989 },
      { name: "Hadar", ra: 14.063, dec: -60.373, mag: 0.61, constellation: "Centaurus", hipId: 68702 },
      { name: "Altair", ra: 18.615, dec: 38.783, mag: 0.76, constellation: "Lyra", hipId: 91262 }
    ];
    for (const star of prominentStars) {
      await storage.insertStar(star);
    }
  }
}
