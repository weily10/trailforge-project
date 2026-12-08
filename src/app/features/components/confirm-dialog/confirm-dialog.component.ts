import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [ButtonModule, DialogModule],
  templateUrl: './confirm-dialog.component.html',
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Input() header = 'Confirmation';
  @Input() message = 'Are you sure you want to continue?';
  @Input() acceptLabel = 'Yes';
  @Input() rejectLabel = 'No';
  @Input() width = '32rem';

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onVisibleChange(visible: boolean): void {
    this.visibleChange.emit(visible);
  }

  confirm(): void {
    this.confirmed.emit();
    this.visibleChange.emit(false);
  }

  cancel(): void {
    this.cancelled.emit();
    this.visibleChange.emit(false);
  }
}
