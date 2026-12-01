import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    standalone: true,
    name: 'markToGrade'
})

export class MarkToGradePipe implements PipeTransform {
    transform(value: any, ...args: any[]) {
        if (value >= 0 && value <= 49) {
            return 'Fail';
        }
        else if (value >= 50 && value <= 60) {
            return 'Pass';
        }
        else if (value >= 61 && value <= 79) {
            return 'Merit';
        }
        else if (value >= 80 && value <= 100) {
            return 'Distinction';
        }
        else throw new Error('Mark must be between 0 and 100');
    }

}

