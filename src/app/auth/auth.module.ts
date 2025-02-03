import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginModule } from './login/login.module';
import { RegisterModule } from './register/register.module';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login/components/login/login.component';
import { SharedModule } from '../shared/shared.module';



@NgModule({
  declarations: [
    
  ],
  imports: [
    CommonModule,
    FormsModule,
    RegisterModule,
    ReactiveFormsModule,
    LoginModule,
    SharedModule
  ],
  exports:[
    FormsModule,
  ]
})
export class AuthModule { }
