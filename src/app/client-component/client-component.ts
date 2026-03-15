import { Client } from '../client';
import { Component, Type } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-client',
  standalone: false,
  templateUrl: './client-component.html',
  styleUrl: './client-component.css',
})
export class ClientComponent {

  formGroupClient: FormGroup;
  clients: Client[] = [];

  constructor(private formBuilder: FormBuilder) {

    this.formGroupClient = formBuilder.group({
      id: [''],
      name: [''],
      email: [''],
      cpf: [''],
      phone: ['']
    });

  }

  save() {
    this.clients.push(this.formGroupClient.value);
    this.formGroupClient.reset();
  }

}
export type { Client };

