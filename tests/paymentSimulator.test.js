import assert from 'node:assert/strict'
import test from 'node:test'
import { simulatePayment } from '../src/utils/paymentSimulator.js'

test('every recipient type and amount receives a failed local  result', () => {
  const attempts = [
    { recipientName: 'Sample contact', recipientId: 'sample@upi', recipientType: 'upi', amount: 1 },
    { recipientName: 'QR recipient', recipientId: 'upi://pay?pa=sample%40upi', recipientType: 'qr', amount: 250.5 },
    { recipientName: 'Mobile recharge', recipientId: '+91 9876543210', recipientType: 'mobile', amount: 599 },
    { recipientName: 'Bank transfer', recipientId: '-beneficiary', recipientType: 'bank', amount: 100000 },
    { recipientName: 'Electricity bill', recipientId: '-customer', recipientType: 'bill', amount: 1250 },
  ]

  for (const attempt of attempts) {
    const result = simulatePayment(attempt)

    assert.equal(result.status, 'failed')
    assert.equal(result.reason, 'Simulated bank server unavailable')
    assert.equal(result., true)
    assert.equal(result.amount, attempt.amount)
    assert.match(result.reference, /^-[A-Z0-9]+-[A-Z0-9]+$/)
  }
})
