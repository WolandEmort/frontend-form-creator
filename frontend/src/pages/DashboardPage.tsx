import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { apiFetch } from '../api/apiFetch';

interface FormItem {
    id: string;
    title: string;
    createdAt: string;
}

export const DashboardPage = () => {
    const navigate = useNavigate();
    const [forms, setForms] = useState<FormItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        if (!localStorage.getItem("access_token") || !user) {
            navigate("/auth");
            return;
        }

        const verifySessionAndLoadData = async () => {
            try {
                // 2. Робимо тестовий запит до захищеного роуту бекенда
                const authResponse = await apiFetch("/auth/me");

                if (authResponse.ok) {
                    const userData = await authResponse.json();
                    console.log("Бекенд підтвердив токен для користувача:", userData);
                }

                // TODO: Пізніше тут буде запит на отримання реальних форм
                // const formsResponse = await apiFetch("/forms");
                // const formsData = await formsResponse.json();
                // setForms(formsData);

                setTimeout(() => {
                    setForms([]);
                    setIsLoading(false);
                }, 500);
            } catch (error) {
                console.error("Помилка мережі:", error);
                setIsLoading(false);
            }
        };

        verifySessionAndLoadData();
    }, [navigate, user]);

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        navigate("/auth");
    };

    if (isLoading) {
        return <div className="p-8 text-center text-gray-500">Завантаження...</div>;
    }

    return (
        <div className="max-w-6xl mx-auto p-6">
            {/* Header */}
            <header className="flex justify-between items-center mb-8 border-b pb-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Мої форми</h1>
                    <p className="text-gray-500 mt-1">
                        Вітаємо, {user?.name || user?.email}!
                    </p>
                </div>
                <div className="flex gap-4">
                    <Button onClick={() => navigate("/builder/:id")} className="bg-blue-600 hover:bg-blue-700">
                        + Створити форму
                    </Button>
                    <Button variant="outline" onClick={handleLogout}>
                        Вийти
                    </Button>
                </div>
            </header>

            {/* Main Content (Forms Grid) */}
            {forms.length === 0 ? (
                <Card className="p-60 text-center flex flex-col items-center border-dashed">
                    <h3 className="text-xl font-medium text-gray-900 mb-2">У вас ще немає форм</h3>
                    <p className="text-gray-500 mb-6">Створіть свою першу форму, щоб почати збирати відповіді.</p>
                    <Button onClick={() => navigate("/forms/new")}>Створити першу форму</Button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {forms.map((form) => (
                        <Card key={form.id} className="p-6 hover:shadow-md transition-shadow">
                            <h3 className="font-semibold text-lg mb-2">{form.title}</h3>
                            <p className="text-sm text-gray-400">
                                Створено: {new Date(form.createdAt).toLocaleDateString()}
                            </p>
                            <div className="mt-4 flex gap-2">
                                <Button variant="outline" className="w-full text-sm">Редагувати</Button>
                                <Button variant="outline" className="w-full text-sm">Відповіді</Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};