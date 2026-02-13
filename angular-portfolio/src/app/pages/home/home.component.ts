import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterModule, TranslatePipe],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent { }
