import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './components/register/register.component';




@NgModule({
    declarations: [
        RegisterComponent
    ],
    exports: [
    ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
    ]
})
export class RegisterModule { }
