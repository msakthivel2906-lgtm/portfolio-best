import { Component, signal, ViewEncapsulation, HostListener, effect, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None
})
export class App implements OnInit {
  protected readonly title = signal('Sakthivel M');
  protected readonly isMenuOpen = signal(false);
  
  // Real-time mouse position
  protected readonly mouseX = signal(0);
  protected readonly mouseY = signal(0);
  
  // Smoothly interpolated follower position (Lerp)
  protected readonly lerpX = signal(0);
  protected readonly lerpY = signal(0);

  // Interaction state
  protected readonly isHovering = signal(false);

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.mouseX.set(e.clientX);
    this.mouseY.set(e.clientY);
    
    // Auto-detect hovering
    const target = e.target as HTMLElement;
    const isLink = !!target.closest('a, button, [role="button"]');
    this.isHovering.set(isLink);
  }

  ngOnInit() {
    this.animateFollower();
  }

  private animateFollower() {
    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;
    
    const update = () => {
      this.lerpX.update(x => lerp(x, this.mouseX(), 0.15));
      this.lerpY.update(y => lerp(y, this.mouseY(), 0.15));
      requestAnimationFrame(update);
    };
    
    requestAnimationFrame(update);
  }

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }
}
