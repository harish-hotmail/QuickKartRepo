import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'userName'
})
export class UserNamePipe implements PipeTransform {

  transform(emailId: string): string {

    return emailId.split('@')[0];

  }

}
