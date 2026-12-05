import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Compare } from './compare';

describe('Compare', () => {
  let component: Compare;
  let fixture: ComponentFixture<Compare>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Compare],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Compare);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
