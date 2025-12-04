import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-inventory',
  imports: [ReactiveFormsModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class Inventory {

  httpClient = inject(HttpClient);
  formBuilder = inject(FormBuilder);
  inventoryForm: FormGroup;
  constructor() {
  this.inventoryForm = this.formBuilder.group({
    productId: ['', Validators.required],
    productName: ['', Validators.required, Validators.minLength(3), Validators.maxLength(100)],
    stockAvailable: [0, Validators.required],
    reOrderStock: [0, Validators.required]
  });
  }
  onSubmit(){
    let httpOptions = {
      headers: new HttpHeaders({ 
        'Content-Type': 'application/json',
        Authorization: 'Khalid-token'
       })
    };
    this.httpClient.post<any>(
  "https://localhost:7260/api/Inventory/SaveInventory",
  this.inventoryForm.value,
  httpOptions
).subscribe({
  next: (res) => {
    console.log(res);
    alert(res.message);  // ← your API message
    this.inventoryForm.reset();
  },
  error: (error) => {
    console.error("Error:", error.error);
  }
});

    console.log(this.inventoryForm.value);
    // this.httpClient.post('http://localhost:3000/api/inventory', this.inventorData)
  }
}
