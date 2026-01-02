import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ModalDialogComponent } from './modal-dialog/modal-dialog.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-app';

  constructor(private _matDialog: MatDialog) { }

  openModal() {
    this._matDialog.open(ModalDialogComponent, {
      width: '400px',
      height: '200px'
    });
  }
}
