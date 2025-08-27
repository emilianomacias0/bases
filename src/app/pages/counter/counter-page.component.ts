import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter-page.component.html',
  styleUrls: ['./counter-page.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterPageComponent {
  count = 10;

  counterSignal = signal(10);

  increaseBy(value: number) {
    this.count += value;
  }

  reset() {
    this.count = 0;
    this.counterSignal.set(0);
  }

  increment() {
    this.increaseBy(1);
    this.counterSignal.update((current) => current + 1);
  }

  decrement() {
    this.increaseBy(-1);
    this.counterSignal.update((current) => current - 1);
  }
}
