import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'aadharFormat',
  standalone: true
})
export class AadharFormatPipe implements PipeTransform {

  transform(value: string | number): string {
    if (!value) return '';

    // Convert to string and remove spaces
    let str = value.toString().replace(/\s+/g, '');

    // Only keep digits
    str = str.replace(/\D/g, '');

    // Ensure max 12 digits
    if (str.length > 12) {
      str = str.substring(0, 12);
    }

    // Format as XXXX-XXXX-XXXX
    return str.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3');
  }


}
