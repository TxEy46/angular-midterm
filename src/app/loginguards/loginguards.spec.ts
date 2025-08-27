import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loginguards } from './loginguards';

describe('Loginguards', () => {
  let component: Loginguards;
  let fixture: ComponentFixture<Loginguards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loginguards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Loginguards);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
