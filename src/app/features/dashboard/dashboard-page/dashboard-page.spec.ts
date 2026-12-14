import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { PetData } from '../../../core/services/pet-data';
import { DashboardPage } from './dashboard-page';

describe('DashboardPage', () => {
  let component: DashboardPage;
  let fixture: ComponentFixture<DashboardPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardPage],
      providers: [provideRouter([]), provideTranslateService({ lang: 'en', fallbackLang: 'en' })],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('marks food setup complete after saving a food for the active pet', () => {
    const petData = TestBed.inject(PetData);
    petData.addPetFromServer({
      ...petData.pet(),
      id: 'setup-reminder-food-test',
      tracking: ['weight', 'food'],
    });

    const foodTask = () =>
      component.setupTasks().find((task) => task.key === 'dashboard.setupFood');

    expect(foodTask()?.complete).toBe(false);
    expect(foodTask()?.path).toBe('/foods');
    const mealTask = () =>
      component.setupTasks().find((task) => task.key === 'dashboard.setupMeal');
    expect(mealTask()?.path).toBe('/records/new');
    expect(mealTask()?.queryParams).toEqual({ tab: 'food' });

    const food = petData.saveFood({
      name: 'Test food',
      category: 'dryFood',
      kcalPerKg: 3200,
    });

    expect(foodTask()?.complete).toBe(true);
    expect(mealTask()?.complete).toBe(false);

    petData.saveMealEvent({
      id: 'setup-reminder-first-meal',
      petId: petData.pet().id,
      type: 'meal',
      foodId: food.id,
      grams: 25,
      eatenAt: '2026-11-09T08:00:00',
    });

    expect(
      component.setupTasks().find((task) => task.key === 'dashboard.setupMeal')?.complete,
    ).toBe(true);
  });
});
