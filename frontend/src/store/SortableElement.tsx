import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { type FormElement } from '../types/form';

interface Props {
    element: FormElement;
}

export const SortableElement = ({ element }: Props) => {
    // Ініціалізуємо хук, передаючи унікальний ID елемента
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id: element.id
    });

    // Застосовуємо трансформації, які генерує dnd-kit під час перетягування
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="p-4 border rounded-md shadow-sm bg-white flex items-center gap-4 group"
        >
            <div
                {...attributes}
                {...listeners}
                className="cursor-grab p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded"
            >
                <svg viewBox="0 0 20 20" width="20" fill="currentColor">
                    <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z" />
                </svg>
            </div>

            <div className="flex-1">
                <span className="font-medium text-gray-900">{element.title}</span>
                <span className="text-sm text-gray-500 ml-2">(Тип: {element.type})</span>
            </div>
        </div>
    );
};