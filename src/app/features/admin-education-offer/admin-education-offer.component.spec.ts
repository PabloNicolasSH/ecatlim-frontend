import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TEST_PROVIDERS} from '../../../testing/test-providers';

import {AdminEducationOfferComponent} from './admin-education-offer.component';

describe('AdminEducationOfferComponent', () => {
  let component: AdminEducationOfferComponent;
  let fixture: ComponentFixture<AdminEducationOfferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEducationOfferComponent],
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminEducationOfferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
