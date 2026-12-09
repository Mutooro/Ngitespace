<template>
  <main>
    <!-- HERO -->
    <section class="hero" id="hero">
      <div class="hero-bg active" role="img"
        aria-label="Coffee and cocoa farming in Uganda"
        :style="{ backgroundImage: 'url(/assets/img/10122026/IMG_5783.webp)' }"></div>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-badge">Uganda · Coffee & Cocoa Value Chains</div>
        <h1>Home of <em>Greener</em><br>Value Chains</h1>
        <p>Ngite Space helps coffee and cocoa buyers, exporters and farming communities in Uganda source sustainably,
          meet EUDR requirements, and build climate resilience.</p>
        <div class="hero-trust">
          <div class="trust-item">
            <i class="fas fa-leaf" aria-hidden="true"></i>
            <span>EUDR Compliant</span>
          </div>
          <div class="trust-item">
            <i class="fas fa-globe-africa" aria-hidden="true"></i>
            <span>Uganda-Based</span>
          </div>
          <div class="trust-item">
            <i class="fas fa-certificate" aria-hidden="true"></i>
            <span>Certified Quality</span>
          </div>
        </div>
        <div class="hero-actions">
          <a href="#paths" class="btn-primary">
            Find Your Starting Point <i class="fas fa-arrow-down"></i>
          </a>
          <router-link to="/contact" class="btn-outline">
            Contact Us
          </router-link>
        </div>
      </div>
      <button type="button" class="hero-scroll" @click="scrollToPaths">
        <div class="hero-scroll-line" aria-hidden="true"></div>
        Scroll
      </button>
    </section>

    <!-- AUDIENCE PATHS -->
    <section class="paths" id="paths">
      <div class="services-header">
        <span class="section-label">Start Here</span>
        <h2 class="section-title">What brings you <em>here?</em></h2>
        <p>Tell us who you are and we'll point you to the right service or talk to us directly.</p>
      </div>
      <div class="paths-grid">
        <div v-for="path in paths" :key="path.title" class="path-card" :class="{ featured: path.featured }">
          <div class="service-icon" aria-hidden="true"><i :class="path.icon"></i></div>
          <h3>{{ path.title }}</h3>
          <p>{{ path.desc }}</p>
          <ul class="path-specs">
            <li v-for="point in path.points" :key="point"><i class="fas fa-check" aria-hidden="true"></i> {{ point }}</li>
          </ul>
          <div class="path-links">
            <router-link :to="path.link" class="service-link">{{ path.cta }} <i class="fas fa-arrow-right"
                aria-hidden="true"></i></router-link>
            <router-link to="/contact" class="path-contact">or talk to us</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <div class="stats-bar" ref="statsRef">
      <div v-for="stat in stats" :key="stat.label" class="stat-item">
        <div class="stat-num">{{ stat.displayValue }}<span v-if="stat.suffix">{{ stat.suffix }}</span></div>
        <div class="stat-label">{{ stat.label }}</div>
      </div>
    </div>

    <!-- SERVICES -->
    <section class="services">
      <div class="services-header">
        <span class="section-label">What We Offer</span>
        <h2 class="section-title">Services by <em>Focus Area</em></h2>
      </div>

      <div class="programs-grid">
        <div v-for="(group, index) in serviceGroups" :key="group.label" class="program-card"
          :class="{ featured: index === 1 }">
          <span class="program-num" aria-hidden="true">0{{ index + 1 }}</span>
          <h3 class="program-title">{{ group.label }}</h3>
          <p class="program-desc">{{ group.desc }}</p>
          <ul class="program-services">
            <li v-for="service in group.services" :key="service.title">
              <div class="program-service-icon" aria-hidden="true"><i :class="service.icon"></i></div>
              <div class="program-service-text">
                <strong>{{ service.title }}</strong>
                <span>{{ service.shortDesc }}</span>
              </div>
              <router-link :to="service.link" class="program-link"
                :aria-label="`Learn more about ${service.title}`">
                <i class="fas fa-arrow-right" aria-hidden="true"></i>
              </router-link>
            </li>
          </ul>
        </div>
      </div>
      <div class="services-more">
        <router-link to="/services" class="btn-primary">View All Services <i class="fas fa-arrow-right"></i></router-link>
      </div>
    </section>

    <!-- NGITE COFFEE SHOWCASE -->
    <section class="coffee-showcase">
      <div class="coffee-showcase-header">
        <span class="section-label">Our Product</span>
        <h2 class="section-title">Introducing <em>Ngite Coffee</em></h2>
        <p>Premium Ugandan coffee, sustainably grown, carefully processed, and ethically distributed.</p>
      </div>
      <div class="coffee-showcase-content">
        <div class="coffee-image">
          <img src="/assets/img/10122026/IMG_NgiteCoffee.webp" alt="Ngite Coffee product showcase" loading="lazy">
        </div>
        <div class="coffee-details">
          <div class="coffee-badge">
            <i class="fas fa-leaf"></i>
            <span>100% Sustainable</span>
          </div>
          <h3>Premium Coffee from Uganda's Finest Farms</h3>
          <p class="coffee-description">Ngite Coffee represents our commitment to quality and sustainability. We grow, process, package, and distribute premium coffee that meets international standards while supporting local farming communities.</p>
          <ul class="coffee-features">
            <li><i class="fas fa-check-circle"></i> Sourced from verified Ugandan farmer groups</li>
            <li><i class="fas fa-check-circle"></i> Quality-controlled processing and packaging</li>
            <li><i class="fas fa-check-circle"></i> Full traceability from farm to cup</li>
            <li><i class="fas fa-check-circle"></i> Climate-resilient farming practices</li>
          </ul>
          <div class="coffee-cta">
            <router-link to="/services#products" class="btn-primary">Learn More <i class="fas fa-arrow-right"></i></router-link>
            <router-link to="/contact" class="btn-outline">Order Now</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- TRAINING & COMMUNITY -->
    <section class="training-section">
      <div class="training-header">
        <span class="section-label">Training & Community</span>
        <h2 class="section-title">Learning That <em>Lasts</em></h2>
        <p class="section-desc">See Ngite Space trainings and farmer group sessions in action across Uganda's coffee and cocoa value chains.</p>
      </div>
      <div class="training-grid">
        <figure v-for="item in trainingHighlights" :key="item.src" class="training-item">
          <img :src="item.src" :alt="item.alt" loading="lazy">
          <figcaption>{{ item.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <div class="divider"></div>

    <!-- FAQ -->
    <section class="faq">
      <div class="faq-image">
        <img src="/assets/img/10122026/IMG_5818.webp" width="500" height="333"
          alt="Cocoa harvest, a value chain Ngite Space works to make climate resilient" loading="lazy">
        <div class="faq-image-caption">
          <strong class="caption-title">Our Mission</strong>
          Building climate resilience and adaptive capacity in the world's food system and trade, mainly coffee and cocoa
          value chains.
        </div>
      </div>
      <div>
        <span class="section-label">FAQ</span>
        <h2 class="section-title">Have Any <em>Questions?</em></h2>
        <br>
        <div class="accordion">
          <div v-for="(item, index) in faqs" :key="index" class="accordion-item" :class="{ open: openFaq === index }">
            <h3>
              <button type="button" class="accordion-head" :aria-expanded="openFaq === index ? 'true' : 'false'"
                :aria-controls="`faq-panel-${index}`" @click="openFaq = openFaq === index ? -1 : index">
                <span class="accordion-question">{{ item.question }}</span>
                <span class="accordion-icon" aria-hidden="true"><i class="fas fa-chevron-down"></i></span>
              </button>
            </h3>
            <div class="accordion-panel" :id="`faq-panel-${index}`" role="region" :aria-label="item.question">
              <div class="accordion-body">
                <p>{{ item.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- NEWS -->
    <section class="news">
      <div class="news-header">
        <div>
          <span class="section-label">Stay Informed</span>
          <h2 class="section-title">Latest News & <em>Updates</em></h2>
        </div>
        <router-link to="/blog" class="btn-primary">All Articles <i class="fas fa-arrow-right"></i></router-link>
      </div>
      <div class="news-grid">
        <div v-for="post in news" :key="post.title" class="news-card">
          <div class="news-thumb">
            <img :src="post.image" :alt="post.title" loading="lazy">
            <span class="news-tag">{{ post.tag }}</span>
          </div>
          <div class="news-body">
            <div class="news-meta">
              <span><i class="fas fa-user" aria-hidden="true"></i> {{ post.author }}</span>
              <span><i class="fas fa-tag" aria-hidden="true"></i> {{ post.category }}</span>
            </div>
            <h3><router-link :to="post.link">{{ post.title }}</router-link></h3>
            <router-link :to="post.link" class="service-link">Read More <i class="fas fa-arrow-right"
                aria-hidden="true"></i></router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA BANNER -->
    <div class="cta-banner">
      <h2>Ready to build a <em>greener</em>, more sustainable future together?</h2>
      <div class="cta-actions">
        <router-link to="/contact" class="btn-gold">Get In Touch</router-link>
        <router-link to="/services" class="btn-white">Our Services</router-link>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const statsRef = ref(null)
// Seeded with the real values so the prerendered HTML carries the numbers.
const stats = ref([
  { label: 'Priority Value Chains', value: 2, displayValue: 2, suffix: '+' },
  { label: 'Key Objectives', value: 7, displayValue: 7, suffix: '' },
  { label: 'Active Projects', value: 4, displayValue: 4, suffix: '' },
  { label: 'Sustainability Focus', value: 100, displayValue: 100, suffix: '%' }
])

let statsFrame

const animateStats = () => {
  if (prefersReducedMotion()) return
  const duration = 2000
  const start = performance.now()
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1)
    stats.value.forEach(stat => {
      stat.displayValue = Math.floor(stat.value * progress)
    })
    if (progress < 1) statsFrame = requestAnimationFrame(step)
  }
  statsFrame = requestAnimationFrame(step)
}

const scrollToPaths = () => {
  document.querySelector('#paths')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

let statsObserver

onMounted(() => {
  if (statsRef.value) {
    statsObserver = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        animateStats()
        statsObserver.disconnect()
      }
    }, { threshold: 0.3 })
    statsObserver.observe(statsRef.value)
  }
})

onUnmounted(() => {
  if (statsObserver) statsObserver.disconnect()
  if (statsFrame) cancelAnimationFrame(statsFrame)
})

const paths = [
  {
    icon: 'fas fa-handshake',
    title: 'Source Coffee & Cocoa',
    desc: 'For buyers, traders and export partners looking for sustainably sourced, traceable Ugandan supply.',
    points: ['Verified farmer groups & exporters', 'Quality & phyto-sanitary documentation', 'Logistics & market coordination'],
    link: '/services?category=sourcing',
    cta: 'Explore Sourcing',
    featured: false
  },
  {
    icon: 'fas fa-file-shield',
    title: 'Get EUDR Support',
    desc: 'For exporters who need deforestation-compliance documentation, farm mapping and risk assessment.',
    points: ['Farm mapping & polygon data', 'Due-diligence statement support', 'Risk assessment & monitoring'],
    link: '/eudr',
    cta: 'Get EUDR Help',
    featured: true
  },
  {
    icon: 'fas fa-wheat-awn',
    title: 'Farmer Training & Support',
    desc: 'For farmers and community organisations building climate resilience, food security and better incomes.',
    points: ['Climate-smart agronomy training', 'Post-harvest loss management', 'Community resilience programmes'],
    link: '/services?category=training',
    cta: 'See Training Programmes',
    featured: false
  }
]

const serviceGroups = [
 {
    label: 'Ngitespace Trainings',
    desc: 'Professional training programs for coffee and cocoa value chains.',
    services: [
      {
        icon: 'fas fa-mug-hot',
        title: 'Coffee & Cocoa Quality Control/Quality Assurance Training',
       // shortDesc: 'Quality control and assurance training for cocoa and coffee value chains.',
        link: '/services?category=training'
      },
        {
        icon: 'fas fa-mug-hot',
        title: 'Coffee Roasting and value addition training programs',
       // shortDesc: 'Quality control and assurance training for cocoa and coffee value chains.',
        link: '/services?category=training'
      },
      {
        icon: 'fas fa-chart-line',
        title: 'Coffee Trade Dynamics',
      //  shortDesc: 'Coffee trade dynamics and marketing expertise for stakeholders.',
        link: '/services?category=training'
      },
      {
        icon: 'fas fa-coffee',
        title: 'Barista Skills',
        //shortDesc: 'Barista and coffee brewing skills training programs.',
        link: '/services?category=training'
      }
    ]
  },
{
    label: 'Sourcing & Trade',
    desc: 'Connecting responsible buyers with verified Ugandan producers.',
    services: [
      {
        icon: 'fas fa-handshake',
        title: 'Buyer Representation',
      //  shortDesc: 'Sustainable sourcing representation for international coffee and cocoa buyers.',
        link: '/services?category=sourcing'
      },
      {
        icon: 'fas fa-clipboard-check',
        title: 'Third Party Quality Assurance',
    //    shortDesc: 'Third party quality assurance ensuring international standards for export products.',
        link: '/services?category=sourcing'
      }
    ]
  },
  {
    label: 'EUDR Compliance',
    desc: 'Documentation, mapping and risk tools for deforestation-free supply chains.',
    services: [
      {
        icon: 'fas fa-file-shield',
        title: 'EUDR Due Diligence',
     //   shortDesc: 'Full support for EU Deforestation Regulation documentation and risk assessment.',
        link: '/eudr'
      },
      {
        icon: 'fas fa-earth-africa',
        title: 'GIS Services',
     //   shortDesc: 'Geospatial mapping for farm delineation and land-use monitoring.',
        link: '/services?category=compliance'
      }
    ]
  },

  {
    label: 'Climate Action',
    desc: 'Building resilient farming communities and advocating for systemic change.',
    services: [
      {
        icon: 'fas fa-bullhorn',
        title: 'Climate Advocacy',
     //   shortDesc: 'Policy advocacy and public campaigns to drive systemic environmental change.',
        link: '/services?category=climate'
      },
      {
        icon: 'fas fa-seedling',
        title: 'Regenerative Agriculture',
      //  shortDesc: 'Promoting regenerative agricultural practices for sustainable farming.',
        link: '/services?category=climate'
      },
      {
        icon: 'fas fa-leaf',
        title: 'Biochar Promotion',
        //shortDesc: 'Biochar production and promotion for soil health and carbon sequestration.',
        link: '/services?category=climate'
      }
    ]
  }
]

const trainingHighlights = [
  {
    src: '/assets/img/10122026/IMG_6345_group_01.webp',
    alt: 'Farmer group meeting for coffee and cocoa producers',
    caption: 'Farmer group meeting'
  },
  {
    src: '/assets/img/10122026/IMG_6347_training_01.webp',
    alt: 'Hands-on training for coffee and cocoa farmers',
    caption: 'Hands-on value chain training'
  },
  {
    src: '/assets/img/10122026/training_02.webp',
    alt: 'Coffee value chain training session',
    caption: 'Coffee processing training'
  },
  {
    src: '/assets/img/10122026/training_03.webp',
    alt: 'Sustainable farming training with farmers',
    caption: 'Sustainable farming training'
  }
]

const openFaq = ref(0)
const faqs = [
  {
    question: "How does climate change impact coffee quality?",
    answer: "Climate change significantly affects coffee quality; from flavor and aroma to bean size. Drought conditions stress plants, leading to smaller beans. Higher temperatures cause faster ripening, reducing time for complex flavor development, and also trigger pest outbreaks that reduce yields."
  },
  {
    question: "What causes climate change?",
    answer: "The primary cause is the increase in greenhouse gases; carbon dioxide, methane, and nitrous oxide; in the atmosphere. These gases trap heat, leading to global warming and climate disruption across ecosystems worldwide."
  },
  {
    question: "How can smallholder farmers survive climate change?",
    answer: "Smallholders can adapt through agroforestry, cover cropping, drought-resistant varieties, water conservation technologies, climate finance, and farmer training. Group formation helps build stronger market connections and collective resilience."
  },
  {
    question: "How does Ngite Space advocate for climate action?",
    answer: "We educate on climate action, support policies for renewable energy, train on cleaner production technologies, and collaborate with climate-focused organizations. Our advocacy holds value chain actors and government accountable for environmental protection."
  }
]

const news = [
  {
    image: '/assets/img/10122026/IMG_5719.webp',
    tag: 'Environment',
    author: 'Ngite Space',
    category: 'Regulation',
    title: 'European Union Deforestation Regulation (EUDR) | What It Means for Uganda',
    link: '/eudr'
  },
  {
    image: '/assets/img/New_Images/step-3-990x_.webp',
    tag: 'Research',
    author: 'Ngite Space',
    category: 'Sustainability',
    title: 'Climate Change and Resource Sustainability in African Agriculture',
    link: '/publication_01'
  },
   {
    image: '/assets/img/New_Images/image_2.jpg',
    tag: 'Partnership',
    author: 'Ngite Space',
    category: 'Partnership',
    title: 'Ngite Space Partnership',
    link: '/partnership'
  }
]
</script>

<style scoped>
.training-section {
  padding: 100px 80px;
  background: var(--offwhite);
}

.training-header {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 50px;
}

.training-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.training-item {
  position: relative;
  margin: 0;
  aspect-ratio: 4 / 3;
  border-radius: 4px;
  overflow: hidden;
  background: var(--forest);
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.training-item img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.training-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.1);
}

.training-item:hover img {
  transform: scale(1.05);
}

.training-item figcaption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 56px 20px 18px;
  background: linear-gradient(to top, rgba(26, 61, 43, 0.92) 0%, rgba(26, 61, 43, 0) 100%);
  color: #fff;
  font-family: var(--heading-font);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
}

@media (max-width: 1024px) {
  .training-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .training-section {
    padding: 60px 24px;
  }

  .training-grid {
    grid-template-columns: 1fr;
  }

  .training-item figcaption {
    font-size: 1rem;
    padding: 48px 18px 16px;
  }
}
</style>
