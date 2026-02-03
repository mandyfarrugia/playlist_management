import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleTrack } from './single-track';

describe('SingleTrack', () => {
  let component: SingleTrack;
  let fixture: ComponentFixture<SingleTrack>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleTrack]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingleTrack);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
