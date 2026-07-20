<template>
  <section class="container mx-auto px-4 py-8 sm:py-12 lg:py-16 max-w-4xl">
    <motion.section
      :initial="reducedMotion ? false : { opacity: 0, y: 30 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.6, ease: 'easeOut' }"
      class="text-center mb-12 sm:mb-16 lg:mb-20"
      aria-labelledby="contact-heading"
    >
      <h1
        id="contact-heading"
        class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4"
      >
        Contact
      </h1>
      <p class="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto px-2">Let's connect!</p>
    </motion.section>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
      <motion.section
        :initial="reducedMotion ? false : { opacity: 0, x: -50 }"
        :animate="{ opacity: 1, x: 0 }"
        :transition="{ duration: 0.6, delay: 0.2, ease: 'easeOut' }"
        class="order-2 lg:order-1"
        aria-labelledby="send-message-heading"
      >
        <h2
          id="send-message-heading"
          class="text-xl sm:text-2xl font-light text-white mb-6 sm:mb-8 text-center lg:text-left"
        >
          Send a Message
        </h2>

        <form @submit.prevent="submitForm" class="space-y-4 sm:space-y-6" novalidate>
          <input
            v-model="honeypot"
            type="text"
            name="_gotcha"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
            class="absolute -left-2499.75 top-auto w-px h-px overflow-hidden"
          />
          <div>
            <label for="name" class="block text-sm font-medium text-gray-300 mb-2"> Name </label>
            <input
              type="text"
              id="name"
              name="name"
              v-model="form.name"
              required
              :aria-invalid="errors.name ? 'true' : undefined"
              :aria-describedby="errors.name ? 'name-error' : undefined"
              class="form-input w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors duration-200 min-h-11 touch-manipulation"
              placeholder="Your name"
            />
            <p v-if="errors.name" id="name-error" class="mt-1 text-sm text-red-400" role="alert">
              {{ errors.name }}
            </p>
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-300 mb-2"> Email </label>
            <input
              type="email"
              id="email"
              name="email"
              v-model="form.email"
              required
              :aria-invalid="errors.email ? 'true' : undefined"
              :aria-describedby="errors.email ? 'email-error' : undefined"
              class="form-input w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors duration-200 min-h-11 touch-manipulation"
              placeholder="your.email@example.com"
            />
            <p v-if="errors.email" id="email-error" class="mt-1 text-sm text-red-400" role="alert">
              {{ errors.email }}
            </p>
          </div>

          <div>
            <label for="subject" class="block text-sm font-medium text-gray-300 mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              v-model="form.subject"
              required
              :aria-invalid="errors.subject ? 'true' : undefined"
              :aria-describedby="errors.subject ? 'subject-error' : undefined"
              class="form-input w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors duration-200 min-h-11 touch-manipulation"
              placeholder="Project inquiry"
            />
            <p
              v-if="errors.subject"
              id="subject-error"
              class="mt-1 text-sm text-red-400"
              role="alert"
            >
              {{ errors.subject }}
            </p>
          </div>

          <div>
            <label for="message" class="block text-sm font-medium text-gray-300 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              v-model="form.message"
              required
              rows="5"
              :aria-invalid="errors.message ? 'true' : undefined"
              :aria-describedby="errors.message ? 'message-error' : undefined"
              class="form-input w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-white/50 focus:outline-none focus:ring-1 focus:ring-white/20 transition-colors duration-200 resize-none min-h-30 touch-manipulation"
              placeholder="Tell me about your project..."
            ></textarea>
            <p
              v-if="errors.message"
              id="message-error"
              class="mt-1 text-sm text-red-400"
              role="alert"
            >
              {{ errors.message }}
            </p>
          </div>

          <button
            type="submit"
            :disabled="isSubmitting"
            class="button cursor-pointer bg-transparent text-white border border-solid border-[rgba(255, 255, 255, 0.3)] rounded-md py-3 px-6 text-sm w-full min-h-11 disabled:opacity-70 disabled:cursor-not-allowed touch-manipulation flex items-center justify-center transition-all duration-300 ease hover:bg-white/10 hover:border-white/50"
            :aria-busy="isSubmitting"
          >
            {{ isSubmitting ? 'Sending...' : 'Send Message' }}
          </button>
        </form>

        <div
          id="form-status"
          role="status"
          aria-live="polite"
          :class="[
            submitMessage ? 'mt-4 p-4 rounded-lg text-sm' : 'sr-only',
            submitStatus === 'success'
              ? 'bg-green-900/30 border border-green-500/30 text-green-300'
              : submitStatus === 'error'
                ? 'bg-red-900/30 border border-red-500/30 text-red-300'
                : ''
          ]"
        >
          {{ submitMessage }}
        </div>
      </motion.section>

      <motion.section
        :initial="reducedMotion ? false : { opacity: 0, x: 50 }"
        :animate="{ opacity: 1, x: 0 }"
        :transition="{ duration: 0.6, delay: 0.4, ease: 'easeOut' }"
        class="order-1 lg:order-2"
        aria-labelledby="get-in-touch-heading"
      >
        <h2
          id="get-in-touch-heading"
          class="text-xl sm:text-2xl font-light text-white mb-6 sm:mb-8 text-center lg:text-left"
        >
          Get in Touch
        </h2>

        <div class="space-y-6 sm:space-y-8">
          <div
            class="bg-white/5 border border-white/10 rounded-lg p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 sm:hover:-translate-y-0.5"
          >
            <h3 class="text-base sm:text-lg font-medium text-white mb-3 sm:mb-4">
              Contact Information
            </h3>
            <div class="space-y-3">
              <div class="flex items-center">
                <Fa6Envelope
                  class="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-gray-400 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:gurmesevskimario@gmail.com"
                  class="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base break-all sm:break-normal touch-manipulation"
                >
                  gurmesevskimario@gmail.com
                </a>
              </div>
              <div class="flex items-center">
                <Fa6LocationDot
                  class="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-gray-400 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="https://maps.app.goo.gl/3G8UtRQMe3xDc9DL6"
                  rel="noopener noreferrer"
                  class="text-gray-300 hover:text-white transition-colors duration-200 text-sm sm:text-base touch-manipulation"
                  target="_blank"
                  aria-label="View location on Google Maps: Skopje, Macedonia"
                >
                  Skopje, Macedonia
                </a>
              </div>
            </div>
          </div>

          <div
            class="bg-white/5 border border-white/10 rounded-lg p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 sm:hover:-translate-y-0.5"
          >
            <h3 class="text-base sm:text-lg font-medium text-white mb-3 sm:mb-4">Connect</h3>
            <div class="flex gap-4 justify-center lg:justify-start">
              <a
                v-for="social in socialLinks"
                :key="social.name"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`Connect with Mario on ${social.name}`"
                class="flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-200 sm:hover:-translate-y-1 touch-manipulation"
              >
                <component :is="social.icon" class="w-5 h-5 text-gray-300" aria-hidden="true" />
                <span class="sr-only">{{ social.name }}</span>
              </a>
            </div>
          </div>

          <div
            class="bg-white/5 border border-white/10 rounded-lg p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 sm:hover:-translate-y-0.5"
          >
            <h3 class="text-base sm:text-lg font-medium text-white mb-3 sm:mb-4">Availability</h3>
            <div class="space-y-2">
              <div class="flex items-center justify-center lg:justify-start">
                <div class="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse-glow"></div>
                <span class="text-gray-300 text-sm">Available</span>
              </div>
              <div class="text-gray-400 text-sm text-center lg:text-left">
                Response time: Within 24 hours
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { motion } from 'motion-v'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const reducedMotion = usePrefersReducedMotion()

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name: string
  email: string
  subject: string
  message: string
}

interface SocialLink {
  name: string
  icon: string
  url: string
}

type SubmitStatus = 'success' | 'error' | ''

const form = ref<ContactForm>({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const errors = ref<FormErrors>({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref<boolean>(false)
const submitMessage = ref<string>('')
const submitStatus = ref<SubmitStatus>('')
const honeypot = ref<string>('')

const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    icon: 'SiGithub',
    url: 'https://github.com/mario-gurmeshevski'
  },
  {
    name: 'LinkedIn',
    icon: 'SiLinkedin',
    url: 'https://www.linkedin.com/in/mario-gurmeshevski-372644291'
  }
]

let messageTimeout: ReturnType<typeof setTimeout> | null = null

watch(
  () => ({ ...form.value }),
  (next, prev) => {
    ;(Object.keys(next) as (keyof FormErrors)[]).forEach((field) => {
      if (prev && next[field] !== prev[field] && errors.value[field]) {
        errors.value[field] = ''
      }
    })
  }
)

const validateForm = (): boolean => {
  let isValid = true
  errors.value = { name: '', email: '', subject: '', message: '' }

  if (!form.value.name.trim()) {
    errors.value.name = 'Name is required'
    isValid = false
  }

  if (!form.value.email.trim()) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Please enter a valid email address'
    isValid = false
  }

  if (!form.value.subject.trim()) {
    errors.value.subject = 'Subject is required'
    isValid = false
  }

  if (!form.value.message.trim()) {
    errors.value.message = 'Message is required'
    isValid = false
  }

  return isValid
}

const submitForm = async (): Promise<void> => {
  if (!validateForm()) return

  if (honeypot.value) {
    submitMessage.value = 'Thank you! Your message has been sent successfully.'
    submitStatus.value = 'success'
    resetForm()
    messageTimeout = setTimeout(() => {
      submitMessage.value = ''
      submitStatus.value = ''
    }, 5000)
    return
  }

  isSubmitting.value = true
  submitMessage.value = ''
  if (messageTimeout) clearTimeout(messageTimeout)

  try {
    const response = await fetch('https://formspree.io/f/xqalzjwe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ...form.value, _gotcha: honeypot.value })
    })

    if (response.ok) {
      submitMessage.value = 'Thank you! Your message has been sent successfully.'
      submitStatus.value = 'success'
      resetForm()
    } else {
      throw new Error('Form submission failed')
    }
  } catch {
    submitMessage.value = 'Sorry, there was an error sending your message. Please try again.'
    submitStatus.value = 'error'
  } finally {
    isSubmitting.value = false

    messageTimeout = setTimeout(() => {
      submitMessage.value = ''
      submitStatus.value = ''
    }, 5000)
  }
}

onUnmounted(() => {
  if (messageTimeout) clearTimeout(messageTimeout)
})

const resetForm = (): void => {
  form.value = {
    name: '',
    email: '',
    subject: '',
    message: ''
  }
  errors.value = { name: '', email: '', subject: '', message: '' }
  honeypot.value = ''
}
</script>
