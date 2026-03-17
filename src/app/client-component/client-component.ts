import { Client } from '../client';
import { Component, signal, Type } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { ClientService } from '../client-service';

@Component({
  selector: 'app-client',
  standalone: false,
  templateUrl: './client-component.html',
  styleUrl: './client-component.css',
})
export class ClientComponent {

  formGroupClient: FormGroup;
  clients = signal<Client[]>([]);

  constructor(private formBuilder: FormBuilder, private service: ClientService) {

    this.formGroupClient = formBuilder.group({
      id: [''],
      name: [''],
      email: [''],
      cpf: [''],
      phone: [''],
    });

  }
  ngOnInit(): void {
    this.service.getAllClients().subscribe(
        {
            next: json => this.clients.set(json)
        }
    );
  }

   save(){
    this.service.save(this.formGroupClient.value).subscribe(
     {
       next: json => {
          this.clients.update(clients => [...clients, json]);
          this.formGroupClient.reset();
       }
     }
    );
 }

}
export type { Client };

