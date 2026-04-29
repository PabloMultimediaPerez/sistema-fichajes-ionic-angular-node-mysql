import { Component } from '@angular/core';

import { addIcons } from 'ionicons';
import { add, addCircle, addCircleSharp, addOutline, addSharp, bagAdd, caretUpCircleSharp, codeWorking, eye, heart, journal, journalOutline, journalSharp, list, location, logoApple, paperPlane, paperPlaneOutline, pencil, person, personAdd, pulse, settingsSharp, star, trash } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor() {
    addIcons({ logoApple, star, eye, pencil, trash, person, journal, list, add, location });
  }
}
