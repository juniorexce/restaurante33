// DUMMY DATA FOR CHECKOUT PAGE
export const statusStyles = {
  processing: {
    color: 'text-amber-400',
    bg: 'bg-amber-900/20',
    label: 'Processing',
  },
  outForDelivery: {
    color: 'text-blue-400',
    bg: 'bg-blue-900/20',
    label: 'Out for Delivery',
  },
  delivered: {
    color: 'text-green-400',
    bg: 'bg-green-900/20',
    label: 'Delivered',
  },
  pending: {
    color: 'text-yellow-400',
    bg: 'bg-yellow-900/20',
    label: 'Payment Pending',
  },
  succeeded: {
    color: 'text-green-400',
    bg: 'bg-green-900/20',
    label: 'Completed',
  },
}

export function getPaymentMethodDetails(method) {
  switch ((method || '').toLowerCase()) {
    case 'cod':
      return { label: 'COD', class: 'bg-yellow-600/30 text-yellow-300 border-yellow-500/50' }
    case 'card':
      return { label: 'Credit/Debit Card', class: 'bg-blue-600/30 text-blue-300 border-blue-500/50' }
    case 'upi':
      return { label: 'UPI Payment', class: 'bg-purple-600/30 text-purple-300 border-purple-500/50' }
    default:
      return { label: 'Online', class: 'bg-green-600/30 text-green-400 border-green-500/50' }
  }
}
