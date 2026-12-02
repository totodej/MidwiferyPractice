import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MidwifeCard } from './midwife-card';

describe('MidwifeCard', () => {
  let component: MidwifeCard;
  let fixture: ComponentFixture<MidwifeCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MidwifeCard],
    }).compileComponents();

    fixture = TestBed.createComponent(MidwifeCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
