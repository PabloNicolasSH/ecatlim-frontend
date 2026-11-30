import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TEST_PROVIDERS} from '../../../testing/test-providers';

import {AdminCreateEducationStageComponent} from './admin-create-education-stage.component';

describe('AdminCreateEducationStageComponent', () => {
  let component: AdminCreateEducationStageComponent;
  let fixture: ComponentFixture<AdminCreateEducationStageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminCreateEducationStageComponent],
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminCreateEducationStageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
