import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectAlertMessage } from '../../state/alerts/alerts.selectors';
import { clearAlert } from '../../state/alerts/alerts.actions';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.css']
})
export class AlertComponent {
  private store = inject(Store);

  // Selector para obtener el mensaje de alerta
  alertMessage$: Observable<string | null> = this.store.select(selectAlertMessage);

  // Limpia la alerta cuando el usuario hace clic en cerrar
  onClose(): void {
    this.store.dispatch(clearAlert());
  }
}
