import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmDialogComponent } from './confirm-dialog.component';

describe('ConfirmDialogComponent', () => {
  let component: ConfirmDialogComponent;
  let fixture: ComponentFixture<ConfirmDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ConfirmDialogComponent],
    });
    fixture = TestBed.createComponent(ConfirmDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should emit confirmation and close the dialog when accepted', () => {
    const confirmed = spyOn(component.confirmed, 'emit');
    const visibleChange = spyOn(component.visibleChange, 'emit');

    component.confirm();

    expect(confirmed).toHaveBeenCalled();
    expect(visibleChange).toHaveBeenCalledWith(false);
  });

  it('should emit cancellation and close the dialog when rejected', () => {
    const cancelled = spyOn(component.cancelled, 'emit');
    const visibleChange = spyOn(component.visibleChange, 'emit');

    component.cancel();

    expect(cancelled).toHaveBeenCalled();
    expect(visibleChange).toHaveBeenCalledWith(false);
  });
});
