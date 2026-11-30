import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TEST_PROVIDERS} from '../../../../testing/test-providers';

import {HoursMetreComponent} from './hours-metre.component';

describe('HoursMetreComponent', () => {
  let component: HoursMetreComponent;
  let fixture: ComponentFixture<HoursMetreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HoursMetreComponent],
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(HoursMetreComponent);
    component = fixture.componentInstance;
    component.hours = {online: 10, contact: 20, practical: 5};
    component.maxLimits = {online: 50, contact: 100, practices: 20};
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
