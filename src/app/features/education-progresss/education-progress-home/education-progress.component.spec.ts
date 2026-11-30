import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TEST_PROVIDERS} from '../../../../testing/test-providers';

import {EducationProgressComponent} from './education-progress.component';

describe('EducationProgressComponent', () => {
  let component: EducationProgressComponent;
  let fixture: ComponentFixture<EducationProgressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationProgressComponent],
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(EducationProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
