import express from 'express';
import { ObjectId } from 'mongodb';
import { normalizeNotePayload, validateNotePayload } from './validation.js';

export function createApp({ notesCollection, pingDb }) {
  const app = express();

  app.use(express.json());

  app.get('/health', async (_req, res) => {
    try {
      await pingDb();
      res.status(200).json({ status: 'ok' });
    } catch (error) {
      res.status(500).json({ status: 'error', message: error.message });
    }
  });

  app.get('/notes', async (_req, res, next) => {
    try {
      const notes = await notesCollection.find({}, { sort: { updatedAt: -1 } }).toArray();
      res.json(notes);
    } catch (error) {
      next(error);
    }
  });

  app.get('/notes/:id', async (req, res, next) => {
    try {
      const note = await notesCollection.findOne({ _id: new ObjectId(req.params.id) });
      if (!note) {
        return res.status(404).json({ message: 'Note not found' });
      }
      res.json(note);
    } catch (error) {
      next(error);
    }
  });

  app.post('/notes', async (req, res, next) => {
    try {
      const validation = validateNotePayload(req.body);
      if (!validation.valid) {
        return res.status(400).json({ errors: validation.errors });
      }

      const normalized = normalizeNotePayload(req.body);
      const now = new Date();
      const note = {
        ...normalized,
        createdAt: now,
        updatedAt: now
      };

      const result = await notesCollection.insertOne(note);
      res.status(201).json({ _id: result.insertedId, ...note });
    } catch (error) {
      next(error);
    }
  });

  app.patch('/notes/:id', async (req, res, next) => {
    try {
      const validation = validateNotePayload(req.body, { partial: true });
      if (!validation.valid) {
        return res.status(400).json({ errors: validation.errors });
      }

      const normalized = normalizeNotePayload(req.body);
      const update = {
        ...Object.fromEntries(Object.entries(normalized).filter(([, value]) => value !== undefined)),
        updatedAt: new Date()
      };

      const result = await notesCollection.findOneAndUpdate(
        { _id: new ObjectId(req.params.id) },
        { $set: update },
        { returnDocument: 'after' }
      );

      if (!result) {
        return res.status(404).json({ message: 'Note not found' });
      }

      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.delete('/notes/:id', async (req, res, next) => {
    try {
      const result = await notesCollection.deleteOne({ _id: new ObjectId(req.params.id) });
      if (result.deletedCount === 0) {
        return res.status(404).json({ message: 'Note not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  app.use((error, _req, res, _next) => {
    if (error instanceof ObjectId.BSONTypeError) {
      return res.status(400).json({ message: 'Invalid note id' });
    }

    if (error.message?.includes('input must be a 24 character hex string')) {
      return res.status(400).json({ message: 'Invalid note id' });
    }

    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  });

  return app;
}
