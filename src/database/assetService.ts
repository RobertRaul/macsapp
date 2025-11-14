import { getDatabase } from './database';
import { Smartphone, Laptop, Accessory } from '@/types';

export const assetService = {
    // SMARTPHONES

    getAllSmartphones: async (): Promise<Smartphone[]> => {
        const db = getDatabase();
        const result = await db.getAllAsync<Smartphone>('SELECT * FROM smartphones ORDER BY id DESC');
        return result;
    },

    getSmartphoneById: async (id: number): Promise<Smartphone | null> => {
        const db = getDatabase();
        const result = await db.getFirstAsync<Smartphone>(
            'SELECT * FROM smartphones WHERE id = ?',
            [id]
        );
        return result;
    },

    createSmartphone: async (smartphone: Omit<Smartphone, 'id'>): Promise<number> => {
        const db = getDatabase();
        const result = await db.runAsync(
            `INSERT INTO smartphones (model, imei, serial_number, assigned_to, status)
       VALUES (?, ?, ?, ?, ?)`,
            [
                smartphone.model,
                smartphone.imei || null,
                smartphone.serial_number || null,
                smartphone.assigned_to || null,
                smartphone.status
            ]
        );
        return result.lastInsertRowId;
    },

    updateSmartphone: async (id: number, smartphone: Partial<Smartphone>): Promise<void> => {
        const db = getDatabase();
        await db.runAsync(
            `UPDATE smartphones 
       SET model = COALESCE(?, model),
           imei = COALESCE(?, imei),
           serial_number = COALESCE(?, serial_number),
           assigned_to = COALESCE(?, assigned_to),
           status = COALESCE(?, status),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
            [
                smartphone.model || null,
                smartphone.imei || null,
                smartphone.serial_number || null,
                smartphone.assigned_to || null,
                smartphone.status || null,
                id
            ]
        );
    },

    deleteSmartphone: async (id: number): Promise<void> => {
        const db = getDatabase();
        await db.runAsync('DELETE FROM smartphones WHERE id = ?', [id]);
    },

    searchSmartphones: async (query: string): Promise<Smartphone[]> => {
        const db = getDatabase();
        const searchTerm = `%${query}%`;
        const result = await db.getAllAsync<Smartphone>(
            `SELECT * FROM smartphones 
       WHERE model LIKE ? OR imei LIKE ? OR assigned_to LIKE ?
       ORDER BY id DESC`,
            [searchTerm, searchTerm, searchTerm]
        );
        return result;
    },

    // LAPTOPS

    getAllLaptops: async (): Promise<Laptop[]> => {
        const db = getDatabase();
        const result = await db.getAllAsync<Laptop>('SELECT * FROM laptops ORDER BY id DESC');
        return result;
    },

    getLaptopById: async (id: number): Promise<Laptop | null> => {
        const db = getDatabase();
        const result = await db.getFirstAsync<Laptop>(
            'SELECT * FROM laptops WHERE id = ?',
            [id]
        );
        return result;
    },

    createLaptop: async (laptop: Omit<Laptop, 'id'>): Promise<number> => {
        const db = getDatabase();
        const result = await db.runAsync(
            `INSERT INTO laptops (brand, model, serial_number, processor, ram, storage, assigned_to, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                laptop.brand,
                laptop.model,
                laptop.serial_number || null,
                laptop.processor || null,
                laptop.ram || null,
                laptop.storage || null,
                laptop.assigned_to || null,
                laptop.status
            ]
        );
        return result.lastInsertRowId;
    },

    updateLaptop: async (id: number, laptop: Partial<Laptop>): Promise<void> => {
        const db = getDatabase();
        await db.runAsync(
            `UPDATE laptops 
       SET brand = COALESCE(?, brand),
           model = COALESCE(?, model),
           serial_number = COALESCE(?, serial_number),
           processor = COALESCE(?, processor),
           ram = COALESCE(?, ram),
           storage = COALESCE(?, storage),
           assigned_to = COALESCE(?, assigned_to),
           status = COALESCE(?, status),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
            [
                laptop.brand || null,
                laptop.model || null,
                laptop.serial_number || null,
                laptop.processor || null,
                laptop.ram || null,
                laptop.storage || null,
                laptop.assigned_to || null,
                laptop.status || null,
                id
            ]
        );
    },

    deleteLaptop: async (id: number): Promise<void> => {
        const db = getDatabase();
        await db.runAsync('DELETE FROM laptops WHERE id = ?', [id]);
    },

    searchLaptops: async (query: string): Promise<Laptop[]> => {
        const db = getDatabase();
        const searchTerm = `%${query}%`;
        const result = await db.getAllAsync<Laptop>(
            `SELECT * FROM laptops 
       WHERE brand LIKE ? OR model LIKE ? OR assigned_to LIKE ?
       ORDER BY id DESC`,
            [searchTerm, searchTerm, searchTerm]
        );
        return result;
    },

    // ACCESSORIES

    getAllAccessories: async (): Promise<Accessory[]> => {
        const db = getDatabase();
        const result = await db.getAllAsync<Accessory>('SELECT * FROM accessories ORDER BY id DESC');
        return result;
    },

    getAccessoryById: async (id: number): Promise<Accessory | null> => {
        const db = getDatabase();
        const result = await db.getFirstAsync<Accessory>(
            'SELECT * FROM accessories WHERE id = ?',
            [id]
        );
        return result;
    },

    createAccessory: async (accessory: Omit<Accessory, 'id'>): Promise<number> => {
        const db = getDatabase();
        const result = await db.runAsync(
            `INSERT INTO accessories (name, type, brand, model, serial_number, assigned_to, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                accessory.name,
                accessory.type,
                accessory.brand || null,
                accessory.model || null,
                accessory.serial_number || null,
                accessory.assigned_to || null,
                accessory.status
            ]
        );
        return result.lastInsertRowId;
    },

    updateAccessory: async (id: number, accessory: Partial<Accessory>): Promise<void> => {
        const db = getDatabase();
        await db.runAsync(
            `UPDATE accessories 
       SET name = COALESCE(?, name),
           type = COALESCE(?, type),
           brand = COALESCE(?, brand),
           model = COALESCE(?, model),
           serial_number = COALESCE(?, serial_number),
           assigned_to = COALESCE(?, assigned_to),
           status = COALESCE(?, status),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
            [
                accessory.name || null,
                accessory.type || null,
                accessory.brand || null,
                accessory.model || null,
                accessory.serial_number || null,
                accessory.assigned_to || null,
                accessory.status || null,
                id
            ]
        );
    },

    deleteAccessory: async (id: number): Promise<void> => {
        const db = getDatabase();
        await db.runAsync('DELETE FROM accessories WHERE id = ?', [id]);
    },

    searchAccessories: async (query: string): Promise<Accessory[]> => {
        const db = getDatabase();
        const searchTerm = `%${query}%`;
        const result = await db.getAllAsync<Accessory>(
            `SELECT * FROM accessories 
       WHERE name LIKE ? OR type LIKE ? OR assigned_to LIKE ?
       ORDER BY id DESC`,
            [searchTerm, searchTerm, searchTerm]
        );
        return result;
    }
};