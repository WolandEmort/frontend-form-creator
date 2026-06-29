import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent
} from '@dnd-kit/core';
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { useFormStore } from '../store/formStore';
import { Button } from '../ui/Button';
import { SortableElement } from '../store/SortableElement';

export const BuilderPage = () => {
    const { form, addElement, reorderElements } = useFormStore();

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = form.elements.findIndex((el) => el.id === active.id);
            const newIndex = form.elements.findIndex((el) => el.id === over.id);

            reorderElements(oldIndex, newIndex);
        }
    };

    const handleSave = () => {
        console.log('Поточний стейт форми:', form);
    };

    return (
        <div className="flex h-screen bg-gray-50">
            <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-4">
                <h2 className="text-lg font-bold text-gray-800">Елементи</h2>
                <div className="flex flex-col gap-2">
                    <div
                        className="p-3 bg-gray-100 border border-gray-300 rounded cursor-pointer hover:bg-gray-200"
                        onClick={() => addElement('text')}
                    >
                        Текстове поле
                    </div>
                    <div
                        className="p-3 bg-gray-100 border border-gray-300 rounded cursor-pointer hover:bg-gray-200"
                        onClick={() => addElement('radio')}
                    >
                        Один зі списку (Radio)
                    </div>
                </div>
            </aside>

            <main className="flex-1 p-8 flex flex-col items-center overflow-y-auto">
                <div className="w-full max-w-3xl flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">{form.title}</h1>
                    <Button onClick={handleSave}>Зберегти форму</Button>
                </div>

                <div className="w-full max-w-3xl bg-white min-h-[500px] border border-gray-200 rounded-lg p-6">
                    {form.elements.length === 0 ? (
                        <div className="h-full min-h-[400px] flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded">
                            Клікніть на панелі зліва, щоб додати елементи
                        </div>
                    ) : (
                        // Провайдер глобального контексту DndKit
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            {/* Контекст списку, що сортується */}
                            <SortableContext
                                items={form.elements.map(e => e.id)}
                                strategy={verticalListSortingStrategy}
                            >
                                <div className="flex flex-col gap-3">
                                    {form.elements.map((el) => (
                                        <SortableElement key={el.id} element={el} />
                                    ))}
                                </div>
                            </SortableContext>
                        </DndContext>
                    )}
                </div>
            </main>
        </div>
    );
};