import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Pnf } from './pnf';

describe('Pnf', () => {
  let component: Pnf;
  let fixture: ComponentFixture<Pnf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pnf],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Pnf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
