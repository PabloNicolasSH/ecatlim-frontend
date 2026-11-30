import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TEST_PROVIDERS} from '../../../testing/test-providers';

import {EducationStageDetailComponent} from './education-stage-detail.component';

describe('EducationStageDetailComponent', () => {
  let component: EducationStageDetailComponent;
  let fixture: ComponentFixture<EducationStageDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationStageDetailComponent],
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(EducationStageDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
