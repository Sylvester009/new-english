'use server';

// Orders must only be created after a payment provider confirms a successful
// transaction. The previous implementation trusted a client-generated ID and
// marked the order as paid without verifying a payment reference.
export async function saveTransactionToSupabase() {
  return {
    success: false,
    error:
      'Order creation is disabled until server-side payment verification is integrated.',
  };
}
