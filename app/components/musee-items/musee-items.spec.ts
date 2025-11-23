import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuseeItems } from './musee-items';

describe('MuseeItems', () => {
  let component: MuseeItems;
  let fixture: ComponentFixture<MuseeItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuseeItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MuseeItems);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
