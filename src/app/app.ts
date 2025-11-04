import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';


interface FormDataModel {
name: string;
email: string;
password: string;
gender: 'Male' | 'Female' | '';
phone: string;
}


@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class AppComponent {
formModel: FormDataModel = {
name: '',
email: '',
password: '',
gender: '',
phone: ''
};


submittedData: FormDataModel | null = null;
passwordVisible = false;


togglePassword() {
this.passwordVisible = !this.passwordVisible;
}


validateEmail(email: string): boolean {
// Example: do not allow .xyz extension
return !email.endsWith('.xyz');
}


onSubmit(form: NgForm) {
if (form.valid && this.validateEmail(this.formModel.email)) {
this.submittedData = { ...this.formModel };
localStorage.setItem('formData', JSON.stringify(this.formModel));
} else {
this.submittedData = null;
if (!this.validateEmail(this.formModel.email)) {
alert('Email is not allowed according to custom rule.');
}
}
}


resetForm(form: NgForm) {
form.resetForm({ name: '', email: '', password: '', gender: '', phone: '' });
this.submittedData = null;
}
}