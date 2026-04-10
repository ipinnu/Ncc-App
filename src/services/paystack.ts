import axios from 'axios';
import { config } from '@constants/config';
import type { GivingCategory } from '@types/index';

const client = axios.create({
  baseURL: config.paystack.baseUrl,
  headers: {
    Authorization: `Bearer ${config.paystack.publicKey}`,
    'Content-Type': 'application/json',
  },
});

export interface InitializePaymentParams {
  email: string;
  amount: number; // kobo (NGN × 100)
  reference: string;
  metadata: {
    userId: string;
    churchId: string;
    category: GivingCategory;
    custom_fields: Array<{ display_name: string; variable_name: string; value: string }>;
  };
  callback_url?: string;
}

export interface PaystackInitResponse {
  status: boolean;
  message: string;
  data: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
}

// ─── Generate a unique reference ─────────────────────────────────────────────

export const generateReference = (): string =>
  `NCC-${Date.now()}-${Math.random().toString(36).slice(2, 9).toUpperCase()}`;

// ─── Initialize transaction ───────────────────────────────────────────────────

const IS_MOCK = !config.paystack.publicKey || config.paystack.publicKey.includes('pk_test_your');

export const initializePayment = async (
  params: InitializePaymentParams,
): Promise<PaystackInitResponse> => {
  if (IS_MOCK) {
    return {
      status: true,
      message: 'Authorization URL created',
      data: {
        authorization_url: 'https://checkout.paystack.com/mock',
        access_code: 'mock-access-code',
        reference: params.reference,
      },
    };
  }
  const { data } = await client.post('/transaction/initialize', {
    email: params.email,
    amount: params.amount * 100, // convert to kobo
    reference: params.reference,
    metadata: params.metadata,
    callback_url: params.callback_url,
    currency: 'NGN',
  });
  return data;
};

// ─── Verify transaction ───────────────────────────────────────────────────────

export const verifyPayment = async (reference: string) => {
  const { data } = await client.get(`/transaction/verify/${reference}`);
  return data;
};

// ─── Quick amount presets (in NGN) ───────────────────────────────────────────

export const QUICK_AMOUNTS = [1_000, 5_000, 10_000, 20_000, 50_000] as const;

// ─── Format NGN ──────────────────────────────────────────────────────────────

export const formatNGN = (amount: number): string =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(amount);
