import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  @Input() cartCount = 0;
  @Output() navigateTo = new EventEmitter<string>();
}
