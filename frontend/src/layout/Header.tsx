import { Link } from "react-router-dom";
import { Button } from "../ui/Button";

export const Header = () => {
    return (
        <header className="w-full border-b border-gray-200 bg-white">
            <div className="w-full px-7 h-16 flex justify-between items-center">
                <Link to="/" className="text-xl font-bold tracking-tight text-gray-900">
                    FormDealer.
                </Link>
                <nav>
                    <Link to="/login">
                        <Button variant="outline">Увійти</Button>
                    </Link>
                </nav>
            </div>
        </header>
    );
};