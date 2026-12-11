import { ChangeDetectionStrategy, Component, computed, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface ProductPillar {
  id: 'app' | 'network' | 'devices';
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  outcomeStat: string;
  outcomeLabel: string;
}

interface FamilyScenario {
  id: 'nri' | 'intercity' | 'recovery';
  tabLabel: string;
  personaTitle: string;
  locationContext: string;
  storyQuote: string;
  narrative: string;
  howJeevayaHelps: string;
}

interface ProductFaq {
  question: string;
  answer: string;
}

interface ParentProfile {
  id: 'amma' | 'appa';
  label: string;
  name: string;
  age: number;
  city: string;
  heartRate: number;
  bpSys: number;
  bpDia: number;
  spo2: number;
  nextNurseVisit: string;
  nurseName: string;
  lastCheckIn: string;
  medicationsTaken: string;
}

interface PlanTier {
  id: string;
  name: string;
  badge?: string;
  monthlyPrice: number;
  quarterlyPrice: number;
  description: string;
  features: string[];
  highlighted?: boolean;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  private readonly fb = inject(FormBuilder);

  // Navigation & Waitlist Modal Signals
  readonly mobileMenuOpen = signal(false);
  readonly waitlistModalOpen = signal(false);
  readonly waitlistSubmitted = signal(false);
  readonly submittedDetails = signal({
    fullName: '',
    email: '',
    parentCity: ''
  });

  // Product Ecosystem Interactive Showcase Signals
  readonly selectedPillarId = signal<'app' | 'network' | 'devices'>('app');

  readonly productPillars: ProductPillar[] = [
    {
      id: 'app',
      badge: '01. The Mobile App',
      title: 'Designed for two generations—calm clarity for you, effortless simplicity for Mom & Dad.',
      subtitle: 'One shared family space replacing scattered WhatsApp messages, paper folders, and anxious calls.',
      description: 'The JeevayaCare mobile app adapts to whoever is holding the phone. Children and NRI siblings get a unified timeline of daily wellbeing, doctor notes, and medication adherence, while parents experience an uncluttered, high-contrast Senior Mode in their preferred Indian language.',
      highlights: [
        'Unified family timeline connecting parents, siblings, and visiting care professionals',
        'Senior-friendly design with large typography and zero technical jargon',
        'Lifetime medical history organized cleanly for instant doctor consultations'
      ],
      outcomeStat: '2 Modes',
      outcomeLabel: 'Tailored experiences for distant children and senior parents inside one cohesive app.'
    },
    {
      id: 'network',
      badge: '02. Verified Care Network',
      title: 'Compassionate, background-verified nurses and Care Coordinators on the ground.',
      subtitle: 'Because technology works best when backed by trusted human presence at your parents’ doorstep.',
      description: 'Whenever your parents need a routine health checkup, post-hospital recovery support, or someone to accompany them to a diagnostic lab, JeevayaCare dispatches vetted GNM/BSc nurses and local Care Coordinators who treat them like their own family.',
      highlights: [
        'Rigorous 5-step police, identity, and state nursing council verification',
        'Dedicated local Care Coordinator who speaks your parents’ mother tongue',
        'Structured post-visit summaries shared directly with family members'
      ],
      outcomeStat: '100% Vetted',
      outcomeLabel: 'Every visiting nurse is council-certified and trained in geriatric empathy.'
    },
    {
      id: 'devices',
      badge: '03. Connected Health & Safety',
      title: 'Quiet, background protection that respects your parents’ independence.',
      subtitle: 'Proactive health awareness and rapid emergency response without making home feel like a hospital.',
      description: 'JeevayaCare seamlessly integrates everyday home health monitors and emergency readiness into your parents’ normal routine—ensuring subtle health shifts are spotted early and urgent moments receive immediate, coordinated local response.',
      highlights: [
        'Effortless sync with standard home BP, pulse oximeter, and glucose monitors',
        'Timezone-smart wellness summaries tailored for NRI and inter-city schedules',
        'Rapid emergency escalation linking family, local responders, and partner hospitals'
      ],
      outcomeStat: '24/7 Peace',
      outcomeLabel: 'Continuous background readiness across India and global NRI timezones.'
    }
  ];

  readonly activePillar = computed(
    () => this.productPillars.find((p) => p.id === this.selectedPillarId()) ?? this.productPillars[0]
  );

  // Real-World Family Scenarios Signals
  readonly selectedScenarioId = signal<'nri' | 'intercity' | 'recovery'>('nri');

  readonly familyScenarios: FamilyScenario[] = [
    {
      id: 'nri',
      tabLabel: 'Global NRI Families',
      personaTitle: 'Vikram (San Jose) & His Parents (Hyderabad)',
      locationContext: '12.5-hour timezone gap &bull; Parents living independently',
      storyQuote: 'I used to wake up at 5 AM PST wondering if Appa’s BP had spiked again and whether Amma remembered his lab test.',
      narrative: 'Like thousands of NRIs in the US, UK, UAE, and Singapore, Vikram wanted to be deeply involved in his parents’ health without making them feel monitored or dependent.',
      howJeevayaHelps: 'JeevayaCare pairs Vikram with a Telugu-speaking Care Coordinator in Hyderabad, schedules bi-weekly home nurse checkups, and delivers calm morning summaries aligned with California time.'
    },
    {
      id: 'intercity',
      tabLabel: 'Working Across Indian Cities',
      personaTitle: 'Meera (Bengaluru) & Her Mother (Chennai)',
      locationContext: 'Busy workweeks &bull; Managing chronic diabetes & hypertension',
      storyQuote: 'Every time Amma visited a specialist, half her old prescriptions were missing and I couldn’t take leave to travel.',
      narrative: 'Even a 1-hour flight between Bengaluru and Chennai feels worlds apart during a busy workweek when a parent needs routine follow-ups and medication adjustments.',
      howJeevayaHelps: 'Every prescription, blood report, and nurse visit note is automatically organized in JeevayaCare—so Meera can join her mother’s doctor consults remotely with the complete medical picture.'
    },
    {
      id: 'recovery',
      tabLabel: 'Post-Hospital Recovery',
      personaTitle: 'Rohan (Mumbai) & His Father (Pune)',
      locationContext: 'Transitioning home after cardiac or orthopedic surgery',
      storyQuote: 'Discharge day was overwhelming—we needed reliable nursing care at home in Pune within 24 hours.',
      narrative: 'The first 30 days after a hospital discharge are the most critical for senior recovery, requiring disciplined vitals tracking, wound/medication care, and doctor coordination.',
      howJeevayaHelps: 'JeevayaCare assigns a verified home nurse in Pune to manage daily recovery milestones while keeping Rohan updated in Mumbai after every single visit.'
    }
  ];

  readonly activeScenario = computed(
    () => this.familyScenarios.find((s) => s.id === this.selectedScenarioId()) ?? this.familyScenarios[0]
  );

  // FAQ Accordion State
  readonly openFaqIndex = signal<number | null>(0);

  readonly faqItems: ProductFaq[] = [
    {
      question: 'What exactly is JeevayaCare?',
      answer: 'JeevayaCare is a consumer elder care product designed for Indian families and NRIs whose parents live in India. It brings together an intuitive mobile app for children and senior parents, a network of background-verified home nurses and local Care Coordinators, and connected home health support.'
    },
    {
      question: 'How is JeevayaCare different from hiring a local nursing agency?',
      answer: 'Traditional agencies operate offline with minimal transparency, inconsistent staff verification, and zero continuity for distant children. JeevayaCare combines vetted, nursing-council-certified professionals with a modern digital platform so you always know who is visiting your parents, what care was provided, and how their health is trending.'
    },
    {
      question: 'Will my parents find the product easy to use?',
      answer: 'Yes. We designed JeevayaCare specifically around senior dignity and simplicity. Parents never have to navigate complicated menus—our Senior Mode uses large typography and local Indian languages, and visiting nurses handle clinical logging during home visits.'
    },
    {
      question: 'Which cities in India does JeevayaCare serve?',
      answer: 'We are onboarding families across Hyderabad, Bengaluru, Chennai, Mumbai, Delhi NCR, Pune, and Bhopal, with rapid expansion into additional Tier-1 and Tier-2 cities based on waitlist demand.'
    }
  ];

  // Reactive Early Access Form
  readonly waitlistForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[+0-9\s\-()]{8,18}$/)]],
    familyType: ['NRI / Global Family', [Validators.required]],
    parentCity: ['Hyderabad', [Validators.required]]
  });

  // UI Event Handlers
  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  selectProductPillar(id: 'app' | 'network' | 'devices'): void {
    this.selectedPillarId.set(id);
  }

  selectScenario(id: 'nri' | 'intercity' | 'recovery'): void {
    this.selectedScenarioId.set(id);
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }

  openWaitlistModal(defaultFamilyType: string): void {
    this.waitlistSubmitted.set(false);
    this.waitlistForm.patchValue({
      familyType: defaultFamilyType || 'NRI / Global Family'
    });
    this.waitlistModalOpen.set(true);
  }

  closeWaitlistModal(): void {
    this.waitlistModalOpen.set(false);
  }

  submitWaitlistForm(): void {
    if (this.waitlistForm.invalid) {
      this.waitlistForm.markAllAsTouched();
      return;
    }

    const raw = this.waitlistForm.getRawValue();
    this.submittedDetails.set({
      fullName: raw.fullName.trim(),
      email: raw.email.trim(),
      parentCity: raw.parentCity
    });
    this.waitlistSubmitted.set(true);
  }
}
