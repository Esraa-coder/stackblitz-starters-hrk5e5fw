import { Component } from '@angular/core';
import { MemberDataService } from '../../data/member-data.service';

@Component({
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
  styleUrl: './signup-form.component.css'
})
export class SignupFormComponent {
  memberName: string = '';
  memberPasscode: string = '';
  showError: string = '';

  constructor(private memberService: MemberDataService) { }

  // Handle form submit
  onSubmitForm(): void {
    this.showError = '';

    // Validate inputs
    if (this.memberName.trim() === '' || this.memberPasscode.trim() === '') {
      this.showError = 'Both fields are required!';
      return;
    }

    // Attempt to add member
    const wasAdded = this.memberService.addMember(this.memberName, this.memberPasscode);
    
    if (!wasAdded) {
      this.showError = 'This name is already taken!';
    } else {
      // Clear the form
      this.memberName = '';
      this.memberPasscode = '';
    }
  }
}
