import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuseeList } from './musee-list';

describe('MuseeList', () => {
  let component: MuseeList;
  let fixture: ComponentFixture<MuseeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuseeList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MuseeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
