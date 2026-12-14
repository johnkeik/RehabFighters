import { Component, OnInit, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';

import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { NgForm, FormsModule } from '@angular/forms';
import { LoaderComponent } from '../loader/loader.component';
import { gsap } from 'gsap';

@Component({
    selector: 'app-contact',
    imports: [FormsModule, LoaderComponent],
    templateUrl: './contact.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit, AfterViewInit {
  user_name: string = '';
  user_email: string = '';
  message: string = '';

  informativeMessage: string = '';
  messageType: string = '';
  emailLoading: boolean = false;

  ngOnInit() {
    // Empty - we'll set states in ngAfterViewInit
  }

  ngAfterViewInit() {
    // Set initial states for animations
    gsap.set('.contact-hero-title', { opacity: 0, y: 30 });
    gsap.set('.contact-info-card', { opacity: 0, y: 30 });
    gsap.set('.contact-form-card', { opacity: 0, y: 30 });
    
    setTimeout(() => {
      this.initAnimations();
    }, 50);
  }

  initAnimations() {
    // Hero title animation
    gsap.to('.contact-hero-title', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out'
    });

    // Info card animation
    gsap.to('.contact-info-card', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.3,
      ease: 'power2.out'
    });

    // Form card animation
    gsap.to('.contact-form-card', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.5,
      ease: 'power2.out'
    });
  }

  onInputChange() {
    // Clear messages when user starts typing
    if (this.informativeMessage !== '') {
      this.informativeMessage = '';
      this.messageType = '';
    }
  }

  public sendEmail(e: Event, contactForm: NgForm) {
    this.informativeMessage = '';
    this.messageType = '';
    this.emailLoading = true;
    emailjs
      .sendForm(
        'service_ci76d1g',
        'template_zhtwxhy',
        e.target as HTMLFormElement,
        { publicKey: 'Qg2y-7Eq6_F6KqH3N' }
      )
      .then(
        () => {
          this.informativeMessage = 'Το μήνυμα στάλθηκε επιτυχώς!';
          this.messageType = 'success';
          contactForm.reset();
          this.emailLoading = false;
        },
        (error) => {
          this.informativeMessage =
            'Υπήρξε κάποιο πρόβλημα. Παρακαλώ δοκιμάστε ξανά!';
          this.messageType = 'error';
          this.emailLoading = false;
        }
      );
  }
}
