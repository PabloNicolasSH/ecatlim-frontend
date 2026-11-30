import {ComponentFixture, TestBed} from '@angular/core/testing';
import {TEST_PROVIDERS} from '../../../testing/test-providers';

import {HomeComponent} from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    localStorage.setItem('me', JSON.stringify({id: 1, email: 'demo@example.com', roles: ['STUDENT'], profile: {name: 'Laura', surname: 'Suárez'}}));
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: TEST_PROVIDERS
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
