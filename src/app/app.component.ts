import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { TestComponent } from './Components/test/test.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: true,
  imports: [TestComponent]
})
export class AppComponent {
  constructor() {}

}
