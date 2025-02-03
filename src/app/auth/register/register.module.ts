import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterComponent } from './components/register/register.component';




@NgModule({
    declarations: [
        RegisterComponent
    ],
    exports: [
    ],
    imports: [
        CommonModule,
    ]
})
export class RegisterModule { }
