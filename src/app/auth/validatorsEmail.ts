import { AbstractControl, ValidationErrors } from '@angular/forms';

export function validateEmail(control: AbstractControl): ValidationErrors | null {
    if (control.value === '') {
      return { required: true };
    }
  
    // Use a regular expression for basic email validation with ".com" at the end
    const emailPattern = /^[a-zA-Z0-9._-]+@[gmail]+\.[a-zA-Z]{2,4}$/;
  
    if (!emailPattern.test(control.value) || !control.value.endsWith('.com')) {
      return { invalidEmail: true, invalidFormat: true, notEndingWithDotCom: true };
    }
  
    return null;
  }
  
export function validatePassword(control: AbstractControl): ValidationErrors | null {
    // Use a regular expression for password validation
    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
  
    if (!passwordPattern.test(control.value)) {
      // Password doesn't meet the pattern
      return {
        invalidPassword: true,
        invalidFormat: true,
        invalidLength: control.value.length < 10,
        invalidHaveNumbers: !/(?=.*\d)/.test(control.value),
        invalidHaveSpecialChar: !/(?=.*[^A-Za-z\d])/.test(control.value),
      };
    }
  
    // Return null if there are no errors
    return null;
  }
  
  
