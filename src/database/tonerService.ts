import { getDatabase } from './database';
import { Toner } from '@/types';

export const tonerService = {
    // Obtener todos los toners
    getAll: async (): Promise<Toner[]> => {
        const db = getDatabase();
        const result = await db.getAllAsync<Toner>('SELECT * FROM toners ORDER BY id DESC');
        return result;
    },

    // Obtener un toner por ID
    getById: async (id: number): Promise<Toner | null> => {
        const db = getDatabase();
        const result = await db.getFirstAsync<Toner>(
            'SELECT * FROM toners WHERE id = ?',
            [id]
        );
        return result;
    },

    // Crear un nuevo toner
    create: async (toner: Omit<Toner, 'id'>): Promise<number> => {
        const db = getDatabase();
        const result = await db.runAsync(
            `INSERT INTO toners (brand, printer_model, toner_model, stock, min_stock)
       VALUES (?, ?, ?, ?, ?)`,
            [
                toner.brand,
                toner.printer_model,
                toner.toner_model,
                toner.stock,
                toner.min_stock
            ]
        );
        return result.lastInsertRowId;
    },

    // Actualizar un toner
    update: async (id: number, toner: Partial<Toner>): Promise<void> => {
        const db = getDatabase();
        await db.runAsync(
            `UPDATE toners 
       SET brand = COALESCE(?, brand),
           printer_model = COALESCE(?, printer_model),
           toner_model = COALESCE(?, toner_model),
           stock = COALESCE(?, stock),
           min_stock = COALESCE(?, min_stock),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
            [
                toner.brand || null,
                toner.printer_model || null,
                toner.toner_model || null,
                toner.stock !== undefined ? toner.stock : null,
                toner.min_stock !== undefined ? toner.min_stock : null,
                id
            ]
        );
    },

    // Eliminar un toner
    delete: async (id: number): Promise<void> => {
        const db = getDatabase();
        await db.runAsync('DELETE FROM toners WHERE id = ?', [id]);
    },

    // Buscar toners
    search: async (query: string): Promise<Toner[]> => {
        const db = getDatabase();
        const searchTerm = `%${query}%`;
        const result = await db.getAllAsync<Toner>(
            `SELECT * FROM toners 
       WHERE brand LIKE ? OR printer_model LIKE ? OR toner_model LIKE ?
       ORDER BY id DESC`,
            [searchTerm, searchTerm, searchTerm]
        );
        return result;
    },

    // Obtener toners con stock bajo
    getLowStock: async (): Promise<Toner[]> => {
        const db = getDatabase();
        const result = await db.getAllAsync<Toner>(
            'SELECT * FROM toners WHERE stock <= min_stock ORDER BY stock ASC'
        );
        return result;
    },

    // Actualizar stock
    updateStock: async (id: number, quantity: number): Promise<void> => {
        const db = getDatabase();
        await db.runAsync(
            'UPDATE toners SET stock = stock + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [quantity, id]
        );
    }
};