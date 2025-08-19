import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AppComponent {
  value = 0;
  result = 0;

  categories = ['Length', 'Weight', 'Temperature'] as const;
  selectedCategory: 'Length' | 'Weight' | 'Temperature' = 'Length';

  unitsMap: { [key in 'Length' | 'Weight' | 'Temperature']: string[] } = {
    Length: ['Meters', 'Kilometers', 'Centimeters'],
    Weight: ['Grams', 'Kilograms', 'Pounds'],
    Temperature: ['Celsius', 'Fahrenheit', 'Kelvin']
  };

  fromUnit = 'Meters';
  toUnit = 'Kilometers';

  errorMessage = '';

  convert(form: NgForm) {
    if (!form.valid) {
      return; 
    }

    this.errorMessage = '';

    if (this.selectedCategory === 'Length') {
      this.convertLength();
    } else if (this.selectedCategory === 'Weight') {
      this.convertWeight();
    } else if (this.selectedCategory === 'Temperature') {
      this.convertTemperature();
    }
  }

  customValueValidator(value: number): boolean {
    if (value <= 0) {
      this.errorMessage = 'Value Should be greater than 0';
      return false;
    }
    return true;
  }

  convertLength() {
    let meters = 0;
    if (this.fromUnit === 'Meters') meters = this.value;
    else if (this.fromUnit === 'Kilometers') meters = this.value * 1000;
    else if (this.fromUnit === 'Centimeters') meters = this.value * 0.01;

    if (this.toUnit === 'Meters') this.result = meters;
    else if (this.toUnit === 'Kilometers') this.result = meters / 1000;
    else if (this.toUnit === 'Centimeters') this.result = meters / 0.01;
  }

  convertWeight() {
    let grams = 0;
    if (this.fromUnit === 'Grams') grams = this.value;
    else if (this.fromUnit === 'Kilograms') grams = this.value * 1000;
    else if (this.fromUnit === 'Pounds') grams = this.value * 453.592;

    if (this.toUnit === 'Grams') this.result = grams;
    else if (this.toUnit === 'Kilograms') this.result = grams / 1000;
    else if (this.toUnit === 'Pounds') this.result = grams / 453.592;
  }

  convertTemperature() {
    let celsius = 0;

    if (this.fromUnit === 'Celsius') celsius = this.value;
    else if (this.fromUnit === 'Fahrenheit') celsius = (this.value - 32) * 5 / 9;
    else if (this.fromUnit === 'Kelvin') celsius = this.value - 273.15;

    if (this.toUnit === 'Celsius') this.result = celsius;
    else if (this.toUnit === 'Fahrenheit') this.result = (celsius * 9 / 5) + 32;
    else if (this.toUnit === 'Kelvin') this.result = celsius + 273.15;
  }

  onCategoryChange() {
    this.fromUnit = this.unitsMap[this.selectedCategory][0];
    this.toUnit = this.unitsMap[this.selectedCategory][1];
    this.value = 0;
    this.result = 0;
    this.errorMessage = '';
  }
}