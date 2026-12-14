import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { afterEach } from 'vitest';
import { PetData } from '../../../core/services/pet-data';
import { RecordEntryPage } from './record-entry-page';

describe('RecordEntryPage', () => {
  beforeEach(() => {
    window.localStorage.removeItem('pet-health-data');
    TestBed.configureTestingModule({
      imports: [RecordEntryPage],
      providers: [
        provideRouter([{ path: 'records/new', component: RecordEntryPage }]),
        provideTranslateService({ lang: 'en', fallbackLang: 'en' }),
      ],
    });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    window.localStorage.removeItem('pet-health-data');
  });

  it('records a meal in the food tab', () => {
    const fixture = TestBed.createComponent(RecordEntryPage);
    fixture.detectChanges();
    const mealForm = fixture.nativeElement.querySelector('app-meal-entry-form');
    expect(mealForm).not.toBeNull();

    const form = mealForm.querySelector('form') as HTMLFormElement;
    (form.elements.namedItem('grams') as HTMLInputElement).value = '45';
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(TestBed.inject(PetData).mealEvents().at(-1)).toMatchObject({
      foodId: 'f1',
      grams: 45,
      type: 'meal',
    });
    expect(fixture.componentInstance.successKey()).toBe('records.saved');
  });

  it('opens the food tab when requested in the URL', async () => {
    const petData = TestBed.inject(PetData);
    petData.savePet({
      ...petData.pet(),
      tracking: ['bloodGlucose', 'food'],
    });

    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/records/new?tab=food', RecordEntryPage);

    expect(component.activeTab()).toBe('food');
    expect(harness.routeNativeElement?.querySelector('app-meal-entry-form')).not.toBeNull();
  });
});
