import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TEST_PROVIDERS} from '../../../testing/test-providers';

import {UserEducationStagesProgressComponent} from './user-education-stages-progress.component';

describe('UserEducationStagesProgressComponent', () => {
  let component: UserEducationStagesProgressComponent;
  let fixture: ComponentFixture<UserEducationStagesProgressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserEducationStagesProgressComponent],
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserEducationStagesProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
