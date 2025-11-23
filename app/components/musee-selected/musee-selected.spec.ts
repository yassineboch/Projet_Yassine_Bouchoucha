import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuseeSelected } from './musee-selected';

describe('MuseeSelected', () => {
  let component: MuseeSelected;
  let fixture: ComponentFixture<MuseeSelected>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuseeSelected]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MuseeSelected);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
