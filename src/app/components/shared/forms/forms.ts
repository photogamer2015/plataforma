import { Component, EventEmitter, Input, Output, SimpleChange, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ModelForms } from '../../../Models/modelForms';

@Component({
  selector: 'app-forms',
  standalone: true,
  imports:[CommonModule, ReactiveFormsModule],
  templateUrl: './forms.html',
  styleUrl: './forms.css',
})
export class Forms {
  @Input() fields: ModelForms []=[];
  @Input() btnText: string = 'Enviar';
  @Input() data: any=null;
  @Output() forSubmit = new EventEmitter<any>();
  @Output() formCancel = new EventEmitter<void>();

  form!: FormGroup;
  constructor(private fb:FormBuilder){}
  ngOnInit(){
    this.lanzarForms();
  }
  ngOnChanges(changes: SimpleChanges):void{
    if(changes['data'] && this.form){
      if(this.data){
        this.form.patchValue(this.data);
      }else{
        this.form.reset();
      }
    }
  }
  lanzarForms():void{
    this.form = this.fb.group({});
    this.fields.forEach(
      field => {
        const definir = field.type=== 'checkbox' ? false: '';
        this.form.addControl(
          field.name,
          this.fb.control(definir, field.validators|| [])
        );
      }
    );
  }
  onSubmit():void{
    if(this.form.valid){
      this.forSubmit.emit(this.form.value);
    }else{
      this.form.markAllAsTouched();
    }
  }
  onCancel():void{
    this.formCancel.emit();
  }
}
