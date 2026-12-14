import { Component, inject, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MealEvent } from '../../../core/models/meal-event.model';
import { PetData } from '../../../core/services/pet-data';
import { localDateKey } from '../../../core/utils/date';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-meal-entry-form',
  styleUrl: './meal-entry-form.scss',
  templateUrl: './meal-entry-form.html',
})
export class MealEntryForm {
  private readonly petData = inject(PetData);

  readonly foods = this.petData.foods;
  readonly saved = output<void>();
  readonly errorKey = signal<string | undefined>(undefined);
  readonly currentDate = localDateKey(new Date());
  readonly currentTime = new Date().toTimeString().slice(0, 5);

  save(event: Event): void {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) {
      return;
    }

    const data = new FormData(form);
    const food = this.foods().find((item) => item.id === data.get('foodId'));
    if (!food) {
      this.errorKey.set('records.invalidEntry');
      return;
    }

    const meal: MealEvent = {
      id: `meal-${globalThis.crypto.randomUUID()}`,
      petId: this.petData.pet().id,
      type: food.category === 'treat' ? 'treat' : 'meal',
      foodId: food.id,
      grams: Number(data.get('grams')),
      eatenAt: `${String(data.get('date'))}T${String(data.get('time'))}:00`,
      notes: String(data.get('notes') ?? '').trim(),
    };

    try {
      this.petData.saveMealEvent(meal);
      this.errorKey.set(undefined);
      this.saved.emit();
      form.reset();
    } catch (error) {
      if (!(error instanceof Error)) {
        throw error;
      }
      if (error.message !== 'Meal entry details are invalid') {
        throw error;
      }
      this.errorKey.set('records.invalidEntry');
    }
  }
}
