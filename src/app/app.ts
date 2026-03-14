import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./component/navbar/navbar";
import { Slider } from "./component/slider/slider";
import { Product } from "./component/product/product";
import { Footer } from "./component/footer/footer";

@Component({
  selector: 'app-root',
  imports: [Navbar, Slider, Product, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerce-app');
}
