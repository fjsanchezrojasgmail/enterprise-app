
import { Component, EventEmitter, Output, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  private fb = inject(FormBuilder);

  @Output() contactSubmit = new EventEmitter<ContactMessage>();

  currentYear = new Date().getFullYear();

  submitted = false;

  contactForm = this.fb.nonNullable.group({
    name: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(80)
    ]],

    email: ['', [
      Validators.required,
      Validators.email
    ]],

    subject: ['', [
      Validators.required,
      Validators.maxLength(100)
    ]],

    message: ['', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(1000)
    ]]
  });

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {

    this.submitted = true;

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.contactSubmit.emit(this.contactForm.getRawValue());

    this.contactForm.reset();
    this.submitted = false;
  }
}

