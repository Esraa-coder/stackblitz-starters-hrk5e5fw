import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

// Member information structure
export interface MemberInfo {
  name: string;
  passcode: string;
}

@Injectable({
  providedIn: 'root'
})
export class MemberDataService {
  // Keep track of all members
  private memberList: MemberInfo[] = [];
  private listChanged = new Subject<void>();
  listChanged$ = this.listChanged.asObservable();

  constructor() { }

  // Add member to list - returns false if name already used
  addMember(name: string, passcode: string): boolean {
    // Look for duplicate names
    for (let i = 0; i < this.memberList.length; i++) {
      if (this.memberList[i].name === name) {
        return false;
      }
    }
    
    // Save the new member
    this.memberList.push({ name, passcode });
    this.listChanged.next();
    return true;
  }

  // Return all members
  getAllMembers(): MemberInfo[] {
    return this.memberList;
  }

  // Delete a member by name
  removeMember(name: string): void {
    this.memberList = this.memberList.filter(member => member.name !== name);
    this.listChanged.next();
  }
}

