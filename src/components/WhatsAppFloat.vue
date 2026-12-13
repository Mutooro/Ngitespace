<template>
  <div class="whatsapp-wrapper">
    <!-- Floating button -->
    <button
      type="button"
      class="whatsapp-float"
      @click="togglePopup"
      :aria-expanded="isOpen"
      aria-controls="whatsapp-popup"
      aria-label="Open WhatsApp chat"
    >
      <i class="fab fa-whatsapp" aria-hidden="true"></i>
      <span class="whatsapp-label">Message Us</span>
    </button>

    <!-- Popup -->
    <transition name="popup">
      <div v-if="isOpen" id="whatsapp-popup" class="whatsapp-popup" role="dialog" aria-modal="true">
        <div class="popup-header">
          <div class="popup-brand">
            <i class="fab fa-whatsapp" aria-hidden="true"></i>
            <span>Ngite Space</span>
          </div>
          <button type="button" class="popup-close" @click="togglePopup" aria-label="Close chat popup">
            <i class="fas fa-times" aria-hidden="true"></i>
          </button>
        </div>

        <div class="popup-body">
          <p class="popup-response-time">Typically replies within a day</p>

          <div class="popup-message">
            <div class="message-avatar">
              <i class="fab fa-whatsapp" aria-hidden="true"></i>
            </div>
            <div class="message-content">
              <strong>Ngite Space</strong>
              <p>Hi there! How can we help you?</p>
            </div>
          </div>

          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener"
            class="popup-start-btn"
            @click="togglePopup"
          >
            <i class="fab fa-whatsapp" aria-hidden="true"></i>
            Start Chat
          </a>

          <p class="popup-powered">Powered by WhatsApp</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const whatsappUrl = 'https://wa.me/256763965806?text=' + encodeURIComponent('Hi Ngite Space! I have a question.')

const togglePopup = () => {
  isOpen.value = !isOpen.value
}
</script>

<style scoped>
.whatsapp-wrapper {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 900;
}

.whatsapp-float {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #25d366;
  color: #fff;
  padding: 14px 20px;
  border-radius: 50px;
  font-family: var(--body-font);
  font-size: 0.9rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4);
  transition: transform 0.25s, box-shadow 0.25s;
}

.whatsapp-float i {
  font-size: 1.5rem;
}

.whatsapp-float:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(37, 211, 102, 0.5);
}

.whatsapp-label {
  color: #fff;
}

/* Popup */
.whatsapp-popup {
  position: absolute;
  bottom: 70px;
  right: 0;
  width: 320px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #075e54;
  padding: 16px 18px;
  color: #fff;
}

.popup-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 1rem;
}

.popup-brand i {
  font-size: 1.3rem;
}

.popup-close {
  background: transparent;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 4px;
  font-size: 1.1rem;
  opacity: 0.9;
  transition: opacity 0.2s;
}

.popup-close:hover {
  opacity: 1;
}

.popup-body {
  padding: 20px 18px;
}

.popup-response-time {
  font-size: 0.8rem;
  color: #5f6d62;
  margin-bottom: 16px;
}

.popup-message {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.message-avatar {
  width: 40px;
  height: 40px;
  background: #25d366;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.message-avatar i {
  font-size: 1.2rem;
}

.message-content {
  background: #e5ddd5;
  padding: 12px 14px;
  border-radius: 8px;
  max-width: 220px;
}

.message-content strong {
  display: block;
  font-size: 0.85rem;
  color: #075e54;
  margin-bottom: 4px;
}

.message-content p {
  font-size: 0.9rem;
  color: #1c1c1c;
  margin: 0;
  line-height: 1.4;
}

.popup-start-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  background: #25d366;
  color: #fff;
  padding: 12px 16px;
  border-radius: 24px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background 0.2s;
}

.popup-start-btn:hover {
  background: #20bd5a;
}

.popup-powered {
  text-align: center;
  font-size: 0.75rem;
  color: #999;
  margin-top: 12px;
}

/* Transition */
.popup-enter-active,
.popup-leave-active {
  transition: all 0.25s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.95);
}

/* Mobile */
@media (max-width: 768px) {
  .whatsapp-wrapper {
    bottom: 16px;
    right: 16px;
  }

  .whatsapp-float {
    padding: 12px 16px;
  }

  .whatsapp-label {
    display: none;
  }

  .whatsapp-popup {
    width: 280px;
    bottom: 60px;
  }
}
</style>
