import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Deals } from './deals';

describe('Deals', () => {
  let component: Deals;
  let fixture: ComponentFixture<Deals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Deals],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Deals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
