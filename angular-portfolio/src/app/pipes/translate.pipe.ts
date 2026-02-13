import { Pipe, PipeTransform } from '@angular/core';
import { TranslationService } from '../services/translation.service';

@Pipe({
    name: 'translate',
    standalone: true,
    pure: false
})
export class TranslatePipe implements PipeTransform {
    constructor(private translationService: TranslationService) { }

    transform(key: string): string {
        const keys = key.split('.');
        let value: any = this.translationService.translations;

        for (const k of keys) {
            value = value[k];
            if (!value) return key;
        }

        return value;
    }
}
