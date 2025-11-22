//declarar variables de estado globales con zustand
import {create} from 'zustand';
import {OrderItem} from './types';
import { Product } from '@prisma/client';

//declaraciones globales de estado con zustand
interface Store {
    order: OrderItem[];
    addToOrder: (product: Product) => void;
}

//implementación de la tienda zustand
export const useStore = create<Store>((set) => ({
    order: [],
    addToOrder: (product) => {
        const {categoryId, image, ...data} = product;

        set((state) => ({
            order: [...state.order, { 
                ...data, 
                quantity: 1,
                subtotal: 1 * product.price
            }]
        }));
    }
}));
