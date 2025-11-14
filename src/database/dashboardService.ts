import { getDatabase } from './database';

export const dashboardService = {
    // Estadísticas de Impresoras
    getPrinterStats: async () => {
        const db = getDatabase();

        const total = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM printers'
        );

        const active = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM printers WHERE status = "Activo"'
        );

        const inactive = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM printers WHERE status = "Inactivo"'
        );

        return {
            total: total?.count || 0,
            active: active?.count || 0,
            inactive: inactive?.count || 0,
        };
    },

    // Estadísticas de Toners
    getTonerStats: async () => {
        const db = getDatabase();

        const total = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM toners'
        );

        const lowStock = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM toners WHERE stock <= min_stock'
        );

        const totalStock = await db.getFirstAsync<{ total: number }>(
            'SELECT SUM(stock) as total FROM toners'
        );

        return {
            total: total?.count || 0,
            lowStock: lowStock?.count || 0,
            totalStock: totalStock?.total || 0,
        };
    },

    // Estadísticas de Mantenimiento
    getMaintenanceStats: async () => {
        const db = getDatabase();

        const tonerChanges = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM toner_changes'
        );

        const drumChanges = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM drum_changes'
        );

        // Últimos 30 días
        const recentToner = await db.getFirstAsync<{ count: number }>(
            `SELECT COUNT(*) as count FROM toner_changes 
       WHERE date(change_date) >= date('now', '-30 days')`
        );

        const recentDrum = await db.getFirstAsync<{ count: number }>(
            `SELECT COUNT(*) as count FROM drum_changes 
       WHERE date(change_date) >= date('now', '-30 days')`
        );

        return {
            totalTonerChanges: tonerChanges?.count || 0,
            totalDrumChanges: drumChanges?.count || 0,
            recentTonerChanges: recentToner?.count || 0,
            recentDrumChanges: recentDrum?.count || 0,
        };
    },

    // Estadísticas de Activos
    getAssetStats: async () => {
        const db = getDatabase();

        const smartphones = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM smartphones'
        );

        const laptops = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM laptops'
        );

        const accessories = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM accessories'
        );

        const assignedSmartphones = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM smartphones WHERE status = "Asignado"'
        );

        const assignedLaptops = await db.getFirstAsync<{ count: number }>(
            'SELECT COUNT(*) as count FROM laptops WHERE status = "Asignado"'
        );

        return {
            totalSmartphones: smartphones?.count || 0,
            totalLaptops: laptops?.count || 0,
            totalAccessories: accessories?.count || 0,
            assignedSmartphones: assignedSmartphones?.count || 0,
            assignedLaptops: assignedLaptops?.count || 0,
            totalAssets: (smartphones?.count || 0) + (laptops?.count || 0) + (accessories?.count || 0),
        };
    },

    // Actividad reciente
    getRecentActivity: async () => {
        const db = getDatabase();

        const recentChanges = await db.getAllAsync(`
      SELECT 
        'toner' as type,
        tc.change_date as date,
        p.brand || ' - ' || p.model as item,
        t.toner_model as details
      FROM toner_changes tc
      LEFT JOIN printers p ON tc.printer_id = p.id
      LEFT JOIN toners t ON tc.toner_id = t.id
      ORDER BY tc.change_date DESC
      LIMIT 5
    `);

        return recentChanges;
    },
};