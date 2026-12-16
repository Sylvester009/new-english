import { create } from 'zustand';

type DeliveryMethod = 'pickup' | 'delivery';
type DeliveryInfo = {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postcode: string;
  phone: string;
};
type CheckoutStore = {
  step: number;
  deliveryMethod: DeliveryMethod;
  deliveryInfo: DeliveryInfo;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetCheckout: () => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  updateDeliveryInfo: (data: Partial<DeliveryInfo>) => void;
};
const initialDeliveryInfo: DeliveryInfo = {
  firstName: '', lastName: '', address: '', city: '', postcode: '', phone: '',
};

export const useCheckoutStore = create<CheckoutStore>()((set) => ({
  step: 1,
  deliveryMethod: 'delivery',
  deliveryInfo: { ...initialDeliveryInfo },
  setStep: step => set({ step: Math.min(4, Math.max(1, Math.trunc(step))) }),
  nextStep: () => set(state => ({ step: Math.min(4, state.step + 1) })),
  prevStep: () => set(state => ({ step: Math.max(1, state.step - 1) })),
  resetCheckout: () => set({
    step: 1,
    deliveryMethod: 'delivery',
    deliveryInfo: { ...initialDeliveryInfo },
  }),
  setDeliveryMethod: method => set({ deliveryMethod: method }),
  updateDeliveryInfo: data => set(state => ({
    deliveryInfo: { ...state.deliveryInfo, ...data },
  })),
}));
