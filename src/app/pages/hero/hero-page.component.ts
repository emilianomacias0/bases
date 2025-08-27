import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero-page.component.html',
  imports: [UpperCasePipe],
})
export class HeroPageComponent {
  private hero = {
    name: 'Superman',
    age: 30,
  };

  name = signal('Superman');
  age = signal(30);

  heroDescription = computed(() => {
    const description = `${this.name()} is ${this.age()} years old.`;
    return description;
  });

  capitalizedName = computed(() => this.name().toUpperCase());

  changeAge() {
    this.age.set(55);
  }

  changeHero() {
    this.name.set('Batman');
    this.age.set(35);
  }

  resetForm() {
    this.name.set('Superman');
    this.age.set(30);
  }
}
