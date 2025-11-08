import { FormGroup, FormControl } from '@angular/forms';

export class CreateTodoForm {
  private form: FormGroup = new FormGroup({
    title: new FormControl(''),
    info: new FormControl('')
  })

  get value(): FormGroup {
    return this.form.value;
  }

  reset() {
    this.form.reset();
  }
}
