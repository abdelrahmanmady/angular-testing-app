import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { Likes } from './likes';

describe('Likes Component', () => {
  let component: Likes;
  let fixture: ComponentFixture<Likes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Likes],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Likes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create the component', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize likes count to 0', () => {
      expect(component.likes).toBe(0);
    });

    it('should initialize isLiked to false', () => {
      expect(component.isLiked).toBeFalsy();
    });
  });

  describe('toggleLike Functionality', () => {
    it('should increment likes count when toggling like from false to true', () => {
      component.toggleLike();
      expect(component.likes).toBe(1);
    });

    it('should set isLiked to true when toggling like', () => {
      component.toggleLike();
      expect(component.isLiked).toBeTruthy();
    });

    it('should decrement likes count when toggling unlike', () => {
      component.toggleLike();
      expect(component.likes).toBe(1);
      component.toggleLike();
      expect(component.likes).toBe(0);
    });

    it('should set isLiked to false when toggling unlike', () => {
      component.toggleLike();
      expect(component.isLiked).toBeTruthy();
      component.toggleLike();
      expect(component.isLiked).toBeFalsy();
    });

    it('should handle multiple toggle sequences correctly', () => {
      // First toggle (like)
      component.toggleLike();
      expect(component.likes).toBe(1);
      expect(component.isLiked).toBeTruthy();

      // Second toggle (unlike)
      component.toggleLike();
      expect(component.likes).toBe(0);
      expect(component.isLiked).toBeFalsy();

      // Third toggle (like again)
      component.toggleLike();
      expect(component.likes).toBe(1);
      expect(component.isLiked).toBeTruthy();
    });
  });

  describe('Template Rendering', () => {
    it('should render button with id "likeBtn"', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');
      expect(button).toBeTruthy();
    });

    it('should render heart symbol in button', () => {
      const heartSpan = fixture.nativeElement.querySelector('span');
      expect(heartSpan.textContent).toContain('♥');
    });

    it('should display initial likes count as 0', () => {
      const countSpan = fixture.nativeElement.querySelectorAll('span')[1];
      expect(countSpan.textContent).toContain('0');
    });
  });

  describe('CSS Class Binding', () => {
    it('should not have "liked" class initially', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');
      expect(button.classList.contains('liked')).toBeFalsy();
    });

    it('should add "liked" class when button is clicked (like action)', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');
      button.click();
      fixture.detectChanges();
      expect(button.classList.contains('liked')).toBeTruthy();
    });

    it('should remove "liked" class when button is clicked again (unlike action)', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');

      button.click();
      fixture.detectChanges();
      expect(button.classList.contains('liked')).toBeTruthy();

      button.click();
      fixture.detectChanges();
      expect(button.classList.contains('liked')).toBeFalsy();
    });
  });

  describe('User Interaction via Click', () => {
    it('should toggle like state when button is clicked', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');
      expect(component.isLiked).toBeFalsy();

      button.click();
      fixture.detectChanges();
      expect(component.isLiked).toBeTruthy();
      expect(component.likes).toBe(1);

      button.click();
      fixture.detectChanges();
      expect(component.isLiked).toBeFalsy();
      expect(component.likes).toBe(0);
    });

    it('should increment likes count with each button click', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');

      button.click();
      fixture.detectChanges();
      expect(component.likes).toBe(1);

      button.click();
      fixture.detectChanges();
      expect(component.likes).toBe(0);

      button.click();
      fixture.detectChanges();
      expect(component.likes).toBe(1);
    });

    it('should update template after button click', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');

      button.click();
      fixture.detectChanges();
      let countSpan = fixture.nativeElement.querySelectorAll('span')[1];
      expect(countSpan.textContent).toContain('1');

      const likedClass = button.classList.contains('liked');
      expect(likedClass).toBeTruthy();
    });

    it('should apply and remove "liked" class on button clicks', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');

      button.click();
      fixture.detectChanges();
      expect(button.classList.contains('liked')).toBeTruthy();

      button.click();
      fixture.detectChanges();
      expect(button.classList.contains('liked')).toBeFalsy();
    });
  });

  describe('Component Structure', () => {
    it('should have a container div with class "like-container"', () => {
      const container = fixture.nativeElement.querySelector('.like-container');
      expect(container).toBeTruthy();
    });

    it('should render button inside like-container', () => {
      const container = fixture.nativeElement.querySelector('.like-container');
      const button = container.querySelector('#likeBtn');
      expect(button).toBeTruthy();
    });

    it('should have two spans inside button', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');
      const spans = button.querySelectorAll('span');
      expect(spans.length).toBe(2);
    });

    it('should have heart symbol in first span and count in second span', () => {
      const spans = fixture.nativeElement.querySelectorAll('span');
      expect(spans[0].textContent).toContain('♥');
      expect(spans[1].textContent).toContain('0');
    });
  });

  describe('State Consistency', () => {
    it('should maintain correct state after series of operations', () => {
      const button = fixture.nativeElement.querySelector('#likeBtn');

      button.click();
      fixture.detectChanges();
      expect(component.likes).toBe(1);
      expect(component.isLiked).toBeTruthy();

      button.click();
      fixture.detectChanges();
      expect(component.likes).toBe(0);
      expect(component.isLiked).toBeFalsy();

      button.click();
      fixture.detectChanges();
      expect(component.likes).toBe(1);
      expect(component.isLiked).toBeTruthy();

      button.click();
      fixture.detectChanges();
      expect(component.likes).toBe(0);
      expect(component.isLiked).toBeFalsy();
    });
  });
});
