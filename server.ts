import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const RSVP_FILE = path.join(DATA_DIR, 'rsvps.json');

interface RsvpRecord {
  id: string;
  guestName?: string;
  guestCount?: number;
  attendance?: 'Joyfully Accept' | 'Regretfully Decline';
  message: string;
  submittedAt: string;
}

async function readRsvps(): Promise<RsvpRecord[]> {
  try {
    const raw = await fs.readFile(RSVP_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeRsvp(record: RsvpRecord): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
  const existing = await readRsvps();
  existing.push(record);
  await fs.writeFile(RSVP_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

function sanitizeWhatsappNumber(raw: string | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 8 ? digits : null;
}

async function createServer() {
  const app = express();
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok'});
  });

  app.get('/api/rsvp/config', (_req, res) => {
    const whatsappNumber = sanitizeWhatsappNumber(
      process.env.FAMILY_WHATSAPP_NUMBER || process.env.VITE_FAMILY_WHATSAPP_NUMBER,
    );
    res.json({
      backendMode: process.env.RSVP_WEBHOOK_URL ? 'webhook+local' : 'local-server',
      whatsappNumberConfigured: Boolean(whatsappNumber),
      whatsappNumber,
    });
  });

  app.get('/api/rsvp/summary', async (_req, res) => {
    const records = await readRsvps();
    res.json({
      totalSubmissions: records.length,
    });
  });

  app.post('/api/rsvp', async (req, res) => {
    try {
      const body = req.body ?? {};
      const message = typeof body.message === 'string' ? body.message.trim().slice(0, 600) : '';

      if (!message || message.length < 2) {
        res.status(400).json({error: 'Please enter your wishes and blessings (2–600 characters).'});
        return;
      }

      const record: RsvpRecord = {
        id: `wish_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        message,
        submittedAt: new Date().toISOString(),
      };

      await writeRsvp(record);

      let webhookForwarded = false;
      const webhookUrl = process.env.RSVP_WEBHOOK_URL?.trim();
      if (webhookUrl) {
        try {
          const webhookResp = await fetch(webhookUrl, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(record),
          });
          webhookForwarded = webhookResp.ok;
        } catch {
          webhookForwarded = false;
        }
      }

      res.status(201).json({
        success: true,
        persistedTo: webhookForwarded ? 'webhook+server' : 'server',
        record: {
          id: record.id,
          message: record.message,
          submittedAt: record.submittedAt,
        },
      });
    } catch {
      res.status(500).json({error: 'Unable to save your wishes right now. Please try again.'});
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
