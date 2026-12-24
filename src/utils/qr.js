export function parseQrPayload(value) {
  const payload = value.trim()
  if (!payload) {
    throw new Error('This QR code did not contain readable information.')
  }

  if (/^upi:\/\//i.test(payload)) {
    const queryStart = payload.indexOf('?')
    const params = new URLSearchParams(queryStart >= 0 ? payload.slice(queryStart + 1) : '')
    const recipientId = params.get('pa') || ''
    const recipientName = params.get('pn') || ''
    const amount = params.get('am') || ''

    if (!recipientId) {
      return {
        recipientId: payload,
        recipientName: 'QR recipient',
        recipientType: 'qr',
        qrPayload: payload,
        amount,
      }
    }

    return {
      recipientId,
      recipientName: recipientName || recipientId,
      recipientType: 'upi',
      qrPayload: payload,
      amount,
    }
  }

  return {
    recipientId: payload,
    recipientName: 'QR recipient',
    recipientType: 'qr',
    qrPayload: payload,
    amount: '',
  }
}
