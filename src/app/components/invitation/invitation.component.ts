import { Component } from '@angular/core';
import { Invitation } from '../../models/invitation.model';

@Component({
  selector: 'app-invitation',
  imports: [],
  templateUrl: './invitation.component.html',
  styleUrl: './invitation.component.css'
})
export class InvitationComponent {

  questions: Invitation[] = [
  // CHEMIN 0 
  { titre: "Are you free tomorrow ?", yesText: 1, noText: 4, gif: "assets/gifs/quest1.gif"},

  // Chemin YES
  { titre: "Do you want to go out with me ?", yesText: 2, noText: 3, gif: "assets/gifs/quest1.gif" }, // 1
  { titre: "What about tomorrow afternoon ?", yesText: 3, noText: 3, gif: "assets/gifs/quest2.gif" }, // 2
  { titre: "Nahh is not a valid answer... See you tomorrow !", gif: "assets/gifs/quest3.gif" },         // 3 (final)

  // Chemin NO
  { titre: "I don't understand the answer... Yes or Nahh ?", yesText: 5, noText: 5, gif: "assets/gifs/quest4.gif" }, // 4
  { titre: "Error... I don't know what 'nahh' means ! Try again", yesText: 1, gif: "assets/gifs/quest4.gif" }        // 5 → retour au chemin YES
  ]; 

  currentQuestionIndex: number = 0;

  answerYes() {
    const next = this.questions[this.currentQuestionIndex].yesText; 
    if(next !== undefined) {
      this.currentQuestionIndex = next;
    }
  }

  answerNo() {
    const next = this.questions[this.currentQuestionIndex].noText; 
    if(next !== undefined) {
      this.currentQuestionIndex = next; 
    }
  }

}
