import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'header-page',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './header-page.html',
  styleUrl: './header-page.css',
})
export default class HeaderPage {}
