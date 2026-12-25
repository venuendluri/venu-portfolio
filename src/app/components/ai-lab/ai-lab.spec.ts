import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AiLab } from './ai-lab';

describe('AiLab', () => {
  let component: AiLab;
  let fixture: ComponentFixture<AiLab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiLab],
    }).compileComponents();

    fixture = TestBed.createComponent(AiLab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
