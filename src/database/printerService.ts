import { getDatabase } from './database';
import { Printer } from '@/types';

export const printerService = {
    // Obtener todas las impresoras
    getAll: async (): Promise<Printer[]> => {
        const db = getDatabase();
        const result = await db.getAllAsync<Printer>('SELECT * FROM printers ORDER BY id DESC');
        return result;
    },

    // Obtener una impresora por ID
    getById: async (id: number): Promise<Printer | null> => {
        const db = getDatabase();
        const result = await db.getFirstAsync<Printer>(
            'SELECT * FROM printers WHERE id = ?',
            [id]
        );
        return result;
    },

    // Crear una nueva impresora
    create: async (printer: Omit<Printer, 'id'>): Promise<number> => {
        const db = getDatabase();
        const result = await db.runAsync(
            `INSERT INTO printers (brand, model, ip_address, area, location, status, stock)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                printer.brand,
                printer.model,
                printer.ip_address || null,
                printer.area || null,
                printer.location || null,
                printer.status,
                printer.stock
            ]
        );
        return result.lastInsertRowId;
    },

    // Actualizar una impresora
    update: async (id: number, printer: Partial<Printer>): Promise<void> => {
        const db = getDatabase();
        await db.runAsync(
            `UPDATE printers 
       SET brand = COALESCE(?, brand),
           model = COALESCE(?, model),
           ip_address = COALESCE(?, ip_address),
           area = COALESCE(?, area),
           location = COALESCE(?, location),
           status = COALESCE(?, status),
           stock = COALESCE(?, stock),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
            [
                printer.brand || null,
                printer.model || null,
                printer.ip_address || null,
                printer.area || null,
                printer.location || null,
                printer.status || null,
                printer.stock !== undefined ? printer.stock : null,
                id
            ]
        );
    },

    // Eliminar una impresora
    delete: async (id: number): Promise<void> => {
        const db = getDatabase();
        await db.runAsync('DELETE FROM printers WHERE id = ?', [id]);
    },

    // Buscar impresoras
    search: async (query: string): Promise<Printer[]> => {
        const db = getDatabase();
        const searchTerm = `%${query}%`;
        const result = await db.getAllAsync<Printer>(
            `SELECT * FROM printers 
       WHERE brand LIKE ? OR model LIKE ? OR area LIKE ? OR location LIKE ?
       ORDER BY id DESC`,
            [searchTerm, searchTerm, searchTerm, searchTerm]
        );
        return result;
    }
};