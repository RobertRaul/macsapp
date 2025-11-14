export type Printer = {
    id?: number;
    brand: string;
    model: string;
    ip_address?: string;
    area?: string;
    location?: string;
    status: string;
    stock: number;
    created_at?: string;
    updated_at?: string;
};

export type Toner = {
    id?: number;
    brand: string;
    printer_model: string;
    toner_model: string;
    stock: number;
    min_stock: number;
    created_at?: string;
    updated_at?: string;
};

export type TonerChange = {
    id?: number;
    printer_id: number;
    toner_id: number;
    change_date: string;
    notes?: string;
    created_at?: string;
};

export type DrumChange = {
    id?: number;
    printer_id: number;
    drum_model: string;
    change_date: string;
    notes?: string;
    created_at?: string;
};

export type Smartphone = {
    id?: number;
    model: string;
    imei?: string;
    serial_number?: string;
    assigned_to?: string;
    status: string;
    created_at?: string;
    updated_at?: string;
};

export type Laptop = {
    id?: number;
    brand: string;
    model: string;
    serial_number?: string;
    processor?: string;
    ram?: string;
    storage?: string;
    assigned_to?: string;
    status: string;
    created_at?: string;
    updated_at?: string;
};

export type Accessory = {
    id?: number;
    name: string;
    type: string;
    brand?: string;
    model?: string;
    serial_number?: string;
    assigned_to?: string;
    status: string;
    created_at?: string;
    updated_at?: string;
};

export type InventoryMovement = {
    id?: number;
    item_type: string;
    item_id: number;
    movement_type: string;
    quantity: number;
    reason?: string;
    created_at?: string;
};