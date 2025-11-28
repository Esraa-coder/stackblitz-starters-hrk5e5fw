import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { MemberDataService, MemberInfo } from '../../data/member-data.service';

@Component({
  selector: 'app-member-display',
  templateUrl: './member-display.component.html',
  styleUrl: './member-display.component.css'
})
export class MemberDisplayComponent implements OnInit, OnDestroy {
  allMembers: MemberInfo[] = [];
  private updateSubscription?: Subscription;

  constructor(private memberService: MemberDataService) { }

  ngOnInit(): void {
    this.refreshMemberList();
    // Update when list changes
    this.updateSubscription = this.memberService.listChanged$.subscribe(() => {
      this.refreshMemberList();
    });
  }

  ngOnDestroy(): void {
    if (this.updateSubscription) {
      this.updateSubscription.unsubscribe();
    }
  }

  // Refresh the member list
  refreshMemberList(): void {
    this.allMembers = this.memberService.getAllMembers();
  }

  // Check if passcode is too short
  hasShortPasscode(passcode: string): boolean {
    if (passcode.length < 5) {
      return true;
    }
    return false;
  }

  // Remove member when clicked
  removeMember(name: string): void {
    this.memberService.removeMember(name);
  }
}
