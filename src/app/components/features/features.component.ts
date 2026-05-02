import { 
  Component, 
  AfterViewInit, 
  ElementRef, 
  ViewChildren, 
  QueryList,
  PLATFORM_ID,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface Feature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.scss'
})
export class FeaturesComponent implements AfterViewInit {
  @ViewChildren('featureCard') featureCards!: QueryList<ElementRef>;
  
  private platformId = inject(PLATFORM_ID);

  features: Feature[] = [
    {
      icon: '🎯',
      title: 'À La Carte Selection',
      description: 'Pay only for what you watch. Choose individual movies, series, or channels without bundled packages.',
      color: '#6366f1'
    },
    {
      icon: '🎬',
      title: '4K Ultra HD',
      description: 'Experience cinema-quality visuals with Dolby Vision HDR and Dolby Atmos surround sound.',
      color: '#ec4899'
    },
    {
      icon: '📱',
      title: 'Watch Anywhere',
      description: 'Stream on any device - smart TVs, phones, tablets, laptops, or gaming consoles.',
      color: '#14b8a6'
    },
    {
      icon: '🤖',
      title: 'AI Recommendations',
      description: 'Our smart algorithm learns your preferences and suggests content you\'ll love.',
      color: '#f59e0b'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Family Profiles',
      description: 'Create up to 6 profiles with personalized watchlists and parental controls.',
      color: '#8b5cf6'
    },
    {
      icon: '⬇️',
      title: 'Offline Downloads',
      description: 'Download content to watch offline during travel or when connectivity is limited.',
      color: '#06b6d4'
    }
  ];

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      gsap.registerPlugin(ScrollTrigger);
      this.initScrollAnimations();
    }
  }

  /**
   * Initialize scroll-triggered animations for feature cards
   */
  private initScrollAnimations(): void {
    // Animate section header
    gsap.from('.features__header', {
      scrollTrigger: {
        trigger: '.features__header',
        start: 'top 80%'
      },
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Animate feature cards with stagger
    this.featureCards.forEach((card, index) => {
      gsap.from(card.nativeElement, {
        scrollTrigger: {
          trigger: card.nativeElement,
          start: 'top 85%'
        },
        opacity: 0,
        y: 60,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'power3.out'
      });
    });
  }
}
