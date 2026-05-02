import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface PricingPlan {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent {
  /** Toggle between monthly and yearly billing */
  isYearly = signal(false);

  plans: PricingPlan[] = [
    {
      name: 'Starter',
      price: 4.99,
      period: 'month',
      description: 'Perfect for casual viewers',
      features: [
        'Access to 5,000+ titles',
        'HD quality streaming',
        '1 device at a time',
        'Limited downloads',
        'Standard support'
      ],
      highlighted: false,
      cta: 'Start Free Trial'
    },
    {
      name: 'Premium',
      price: 12.99,
      period: 'month',
      description: 'Best for entertainment enthusiasts',
      features: [
        'Access to 50,000+ titles',
        '4K Ultra HD + HDR',
        '4 devices simultaneously',
        'Unlimited downloads',
        'Priority support',
        'Early access to new releases',
        'Ad-free experience'
      ],
      highlighted: true,
      cta: 'Get Premium'
    },
    {
      name: 'Family',
      price: 19.99,
      period: 'month',
      description: 'Perfect for the whole family',
      features: [
        'Everything in Premium',
        '6 profiles',
        '6 devices simultaneously',
        'Kids-safe mode',
        'Parental controls',
        'Family sharing',
        'Dedicated family support'
      ],
      highlighted: false,
      cta: 'Start Family Plan'
    }
  ];

  toggleBilling(): void {
    this.isYearly.update(value => !value);
  }

  /**
   * Calculate price based on billing period
   */
  getPrice(basePrice: number): number {
    if (this.isYearly()) {
      // 20% discount for yearly
      return Math.round(basePrice * 12 * 0.8);
    }
    return basePrice;
  }

  /**
   * Get billing period label
   */
  getPeriod(): string {
    return this.isYearly() ? 'year' : 'month';
  }
}
