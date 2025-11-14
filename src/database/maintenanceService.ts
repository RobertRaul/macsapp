import { getDatabase } from './database';
import { TonerChange, DrumChange } from '../types';

export const maintenanceService = {
    // CAMBIOS DE TONER

    // Obtener todos los cambios de toner
    getAllTonerChanges: async () => {
        const db = getDatabase();
        const result = await db.getAllAsync(`
      SELECT 
        tc.*,
        p.brand || ' - ' || p.model as printer_name,
        t.toner_model
      FROM toner_changes tc
      LEFT JOIN printers p ON tc.printer_id = p.id
      LEFT JOIN toners t ON tc.toner_id = t.id
      ORDER BY tc.change_date DESC
    `);
        return result;
    },

    // Crear cambio de toner
    createTonerChange: async (change: Omit<TonerChange, 'id'>): Promise<number> => {
        const db = getDatabase();
        const result = await db.runAsync(
            `INSERT INTO toner_changes (printer_id, toner_id, change_date, notes)
       VALUES (?, ?, ?, ?)`,
            [
                change.printer_id,
                change.toner_id,
                change.change_date,
                change.notes || null
            ]
        );

        // Reducir stock del toner
        await db.runAsync(
            'UPDATE toners SET stock = stock - 1 WHERE id = ?',
            [change.toner_id]
        );

        return result.lastInsertRowId;
    },

    // Eliminar cambio de toner
    deleteTonerChange: async (id: number): Promise<void> => {
        const db = getDatabase();

        // Obtener el toner_id antes de eliminar
        const change = await db.getFirstAsync<TonerChange>(
            'SELECT toner_id FROM toner_changes WHERE id = ?',
            [id]
        );

        if (change) {
            // Devolver el stock
            await db.runAsync(
                'UPDATE toners SET stock = stock + 1 WHERE id = ?',
                [change.toner_id]
            );
        }

        await db.runAsync('DELETE FROM toner_changes WHERE id = ?', [id]);
    },

    // Obtener cambios de toner por impresora
    getTonerChangesByPrinter: async (printerId: number) => {
        const db = getDatabase();
        const result = await db.getAllAsync(`
      SELECT 
        tc.*,
        t.toner_model
      FROM toner_changes tc
      LEFT JOIN toners t ON tc.toner_id = t.id
      WHERE tc.printer_id = ?
      ORDER BY tc.change_date DESC
    `, [printerId]);
        return result;
    },

    // CAMBIOS DE TAMBOR

    // Obtener todos los cambios de tambor
    getAllDrumChanges: async () => {
        const db = getDatabase();
        const result = await db.getAllAsync(`
      SELECT 
        dc.*,
        p.brand || ' - ' || p.model as printer_name
      FROM drum_changes dc
      LEFT JOIN printers p ON dc.printer_id = p.id
      ORDER BY dc.change_date DESC
    `);
        return result;
    },

    // Crear cambio de tambor
    createDrumChange: async (change: Omit<DrumChange, 'id'>): Promise<number> => {
        const db = getDatabase();
        const result = await db.runAsync(
            `INSERT INTO drum_changes (printer_id, drum_model, change_date, notes)
       VALUES (?, ?, ?, ?)`,
            [
                change.printer_id,
                change.drum_model,
                change.change_date,
                change.notes || null
            ]
        );
        return result.lastInsertRowId;
    },

    // Eliminar cambio de tambor
    deleteDrumChange: async (id: number): Promise<void> => {
        const db = getDatabase();
        await db.runAsync('DELETE FROM drum_changes WHERE id = ?', [id]);
    },

    // Obtener cambios de tambor por impresora
    getDrumChangesByPrinter: async (printerId: number) => {
        const db = getDatabase();
        const result = await db.getAllAsync(
            'SELECT * FROM drum_changes WHERE printer_id = ? ORDER BY change_date DESC',
            [printerId]
        );
        return result;
    },

    // Buscar en cambios de toner
    searchTonerChanges: async (query: string) => {
        const db = getDatabase();
        const searchTerm = `%${query}%`;
        const result = await db.getAllAsync(`
      SELECT 
        tc.*,
        p.brand || ' - ' || p.model as printer_name,
        t.toner_model
      FROM toner_changes tc
      LEFT JOIN printers p ON tc.printer_id = p.id
      LEFT JOIN toners t ON tc.toner_id = t.id
      WHERE p.brand LIKE ? OR p.model LIKE ? OR t.toner_model LIKE ?
      ORDER BY tc.change_date DESC
    `, [searchTerm, searchTerm, searchTerm]);
        return result;
    },

    // Buscar en cambios de tambor
    searchDrumChanges: async (query: string) => {
        const db = getDatabase();
        const searchTerm = `%${query}%`;
        const result = await db.getAllAsync(`
      SELECT 
        dc.*,
        p.brand || ' - ' || p.model as printer_name
      FROM drum_changes dc
      LEFT JOIN printers p ON dc.printer_id = p.id
      WHERE p.brand LIKE ? OR p.model LIKE ? OR dc.drum_model LIKE ?
      ORDER BY dc.change_date DESC
    `, [searchTerm, searchTerm, searchTerm]);
        return result;
    }
};