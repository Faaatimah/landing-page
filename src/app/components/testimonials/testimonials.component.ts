import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent {
  currentIndex = signal(0);

  testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Film Enthusiast',
      avatar: 'SJ',
      content: 'Media Alacarte changed how I consume content. I only pay for what I actually want to watch. The 4K quality is stunning, and the AI recommendations are surprisingly accurate!',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Tech Reviewer',
      avatar: 'MC',
      content: 'Finally, a streaming service that respects my wallet. The à la carte model is brilliant, and the interface is clean and intuitive. Highly recommended for anyone tired of paying for channels they never watch.',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Working Parent',
      avatar: 'ER',
      content: 'The family plan is a lifesaver. Each kid has their own profile with appropriate content, and I can download shows for long car rides. Worth every penny!',
      rating: 5
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Documentary Buff',
      avatar: 'DK',
      content: 'The documentary selection is incredible. I\'ve discovered so many amazing films I never would have found elsewhere. The offline download feature is perfect for flights.',
      rating: 4
    }
  ];

  /**
   * Navigate to previous testimonial
   */
  prev(): void {
    this.currentIndex.update(i => 
      i === 0 ? this.testimonials.length - 1 : i - 1
    );
  }

  /**
   * Navigate to next testimonial
   */
  next(): void {
    this.currentIndex.update(i => 
      i === this.testimonials.length - 1 ? 0 : i + 1
    );
  }

  /**
   * Jump to specific testimonial
   */
  goTo(index: number): void {
    this.currentIndex.set(index);
  }

  /**
   * Generate array for star rating display
   */
  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
