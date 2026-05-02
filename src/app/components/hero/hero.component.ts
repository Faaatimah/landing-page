import { 
  Component, 
  OnInit, 
  OnDestroy, 
  ElementRef, 
  ViewChild,
  AfterViewInit,
  PLATFORM_ID,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('heroSection') heroSection!: ElementRef<HTMLElement>;
  @ViewChild('particleCanvas') particleCanvas!: ElementRef<HTMLCanvasElement>;
  
  private platformId = inject(PLATFORM_ID);
  private animationFrame: number | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];

  /** Statistics to display */
  stats = [
    { value: '10M+', label: 'Active Users' },
    { value: '50K+', label: 'Movies & Shows' },
    { value: '4K', label: 'Ultra HD Quality' },
    { value: '99.9%', label: 'Uptime' }
  ];

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initParticles();
      this.initGsapAnimations();
    }
  }

  ngOnDestroy(): void {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }

  /**
   * Initialize particle animation system
   */
  private initParticles(): void {
    const canvas = this.particleCanvas.nativeElement;
    this.ctx = canvas.getContext('2d');
    
    if (!this.ctx) return;

    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    // Create particles
    for (let i = 0; i < 80; i++) {
      this.particles.push(new Particle(canvas.width, canvas.height));
    }

    this.animateParticles();
  }

  /**
   * Resize canvas to match viewport
   */
  private resizeCanvas(): void {
    const canvas = this.particleCanvas.nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  /**
   * Main particle animation loop
   */
  private animateParticles(): void {
    if (!this.ctx) return;
    
    const canvas = this.particleCanvas.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.particles.forEach(particle => {
      particle.update(canvas.width, canvas.height);
      particle.draw(this.ctx!);
    });

    this.animationFrame = requestAnimationFrame(() => this.animateParticles());
  }

  /**
   * Initialize GSAP entrance animations
   */
  private initGsapAnimations(): void {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero__badge', {
      opacity: 0,
      y: 20,
      duration: 0.6
    })
    .from('.hero__title', {
      opacity: 0,
      y: 40,
      duration: 0.8
    }, '-=0.3')
    .from('.hero__subtitle', {
      opacity: 0,
      y: 30,
      duration: 0.6
    }, '-=0.4')
    .from('.hero__actions', {
      opacity: 0,
      y: 20,
      duration: 0.5
    }, '-=0.3')
    .from('.hero__stats', {
      opacity: 0,
      y: 30,
      duration: 0.6
    }, '-=0.2')
    .from('.hero__visual', {
      opacity: 0,
      scale: 0.9,
      duration: 1
    }, '-=0.4');
  }
}

/**
 * Particle class for background animation
 */
class Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.5 + 0.1;
    
    // Random color from palette
    const colors = ['#6366f1', '#ec4899', '#14b8a6', '#818cf8'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update(canvasWidth: number, canvasHeight: number): void {
    this.x += this.speedX;
    this.y += this.speedY;

    // Wrap around screen
    if (this.x > canvasWidth) this.x = 0;
    if (this.x < 0) this.x = canvasWidth;
    if (this.y > canvasHeight) this.y = 0;
    if (this.y < 0) this.y = canvasHeight;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}
