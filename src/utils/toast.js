let toastId = 0
const toasts = new Map()

export const showToast = (message, type = 'info') => {
  const id = toastId++
  const toast = { id, message, type }
  toasts.set(id, toast)
  
  // Trigger custom event
  window.dispatchEvent(new CustomEvent('toast', { detail: toast }))
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    removeToast(id)
  }, 3000)
  
  return id
}

export const removeToast = (id) => {
  toasts.delete(id)
  window.dispatchEvent(new CustomEvent('toast-remove', { detail: { id } }))
}

export const getToasts = () => Array.from(toasts.values())

