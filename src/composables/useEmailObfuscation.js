import { ref, computed } from 'vue'

/**
 * Email obfuscation composable
 * Encodes email addresses to protect from spam harvesters
 * Decodes on user interaction (click)
 */
export function useEmailObfuscation(email) {
  const isRevealed = ref(false)
  const displayEmail = ref('')

  // Base64 encode the email for storage in source code
  const encodedEmail = btoa(email)

  // Decode and reveal the email
  const revealEmail = () => {
    displayEmail.value = atob(encodedEmail)
    isRevealed.value = true
  }

  // Computed property for mailto: link
  const mailtoLink = computed(() => {
    return isRevealed.value ? `mailto:${displayEmail.value}` : '#'
  })

  // Computed property for display text
  const displayText = computed(() => {
    return isRevealed.value ? displayEmail.value : 'Click to reveal email'
  })

  return {
    encodedEmail,
    displayEmail,
    isRevealed,
    revealEmail,
    mailtoLink,
    displayText
  }
}
