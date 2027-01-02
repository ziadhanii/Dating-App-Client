import { Location } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-not-found',
  imports: [],
  templateUrl: './not-found.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './not-found.css'
})
export class NotFound {
  private location = inject(Location);

  goBack() {
    this.location.back();
  }
}
