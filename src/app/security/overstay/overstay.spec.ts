import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Overstay } from './overstay';

describe('Overstay', () => {
  let component: Overstay;
  let fixture: ComponentFixture<Overstay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Overstay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Overstay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
