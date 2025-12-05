import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-item.html',
  styleUrls: ['./book-item.scss']
})
export class BookItemComponent {

  @Input() book: any;  
  @Output() view = new EventEmitter<number>(); 

  openDetails() {
    this.view.emit(this.book.id);
  }
}
