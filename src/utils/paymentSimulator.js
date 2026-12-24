export function simulatePayment(attempt) {
  const reference = `-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 7)
    .toUpperCase()}`

  return {
    reference,
    amount: Number(attempt.amount) || 0,
    recipient: attempt.recipientName || attempt.recipientId || 'Unknown recipient',
    recipientName: attempt.recipientName || '',
    recipientId: attempt.recipientId || '',
    recipientType: attempt.recipientType || 'upi',
    message: attempt.message || '',
    status: 'failed',
    reason: 'Simulated bank server unavailable',
    createdAt: new Date().toISOString(),
  }
}

export function formatRupees(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0)
}
