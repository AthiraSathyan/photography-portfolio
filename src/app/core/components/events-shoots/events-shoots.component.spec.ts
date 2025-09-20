import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsShootsComponent } from './events-shoots.component';

describe('EventsShootsComponent', () => {
  let component: EventsShootsComponent;
  let fixture: ComponentFixture<EventsShootsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventsShootsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsShootsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
