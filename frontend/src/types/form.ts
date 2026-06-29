export type QuestionType = 'text' | 'textarea' | 'radio' | 'checkbox';

export interface FormElement {
    id: string; // Унікальний ідентифікатор конкретного блоку в робочій області
    type: QuestionType; // Тип питання
    title: string; // Текст питання
    description?: string; // Підказка до питання (опціонально)
    required: boolean; // Валідація: чи є поле обов'язковим
    options?: string[]; // Масив варіантів відповіді (для radio та checkbox)
}

export interface Form {
    id?: string;
    title: string;
    description: string;
    elements: FormElement[];
}