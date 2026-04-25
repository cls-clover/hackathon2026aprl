import { Outlet, useNavigate } from 'react-router-dom';
import { NavButton } from '@/components/ui/NavButton';
import { Container } from '@/components/ui/Container';

export const MainLayout = () => {
  const navigate = useNavigate();

  return (
    // Задаем темный фон для всего приложения
    <div className="min-h-screen flex flex-col">
      {/* Header во всю ширину, прозрачность 60% (bg-opacity) и размытие фона */}
      <header className="sticky top-0 z-50 w-full pt-6 pb-4">
        <Container>
          {/* Длинная капсула с тонкой рамкой */}
          <div className="w-full border border-[#FFC870] bg-[#222222]/60 rounded-full p-1.5 flex items-center justify-start gap-3 overflow-x-auto">
            <NavButton to="/add">Добавление</NavButton>
            <NavButton to="/">Заявки</NavButton>

            {/* navigate(-1) работает ровно как стрелочка "назад" в браузере */}
            <NavButton onClick={() => navigate(-1)}>Назад</NavButton>
          </div>
        </Container>
      </header>

      {/* Основная часть контента */}
      <main className="flex-1 py-4">
        <Container>
          <Outlet />
        </Container>
      </main>
    </div>
  );
};
