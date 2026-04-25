import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { OutlineButton } from '@/components/ui/OutlineButton';

import justiceBg from '@/assets/images/femida2.png';

export const ClientDetails = () => {
  const { id } = useParams();

  const client = {
    name: 'Покаченов Александр Петрович',
    chance: 60,
    issues: [
      'Непогашенный кредит в другом банке',
      'Частая смена места работы за последний год',
      'Несоответствие заявленного дохода выписке',
      'Высокая кредитная нагрузка (более 40%)',
      'Просрочки платежей в 2023 году',
      'Отсутствие поручителей',
    ],
  };

  useEffect(() => {
    document.body.style.backgroundImage = `url(${justiceBg})`;
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundPosition = 'left bottom';
    document.body.style.backgroundSize = 'cover';

    document.body.style.zIndex = '-2';
    document.body.style.position = 'relative';

    return () => {
      document.body.style.backgroundImage = '';
      document.body.style.zIndex = '';
      document.body.style.position = '';
    };
  }, []);

  return (
    <>
      <div className="min-h-[calc(100vh-94px)] w-full relative pt-3 z-10 flex flex-col items-end">
        <h1 className="text-6xl font-light text-[#FFC870] mb-6 tracking-tight text-right w-full">
          {client.name}
        </h1>

        <div className="w-full xl:w-[85%] border border-[#FFC870] rounded-[40px] bg-[#222222]/40 backdrop-blur-xs p-8 flex flex-col lg:flex-row gap-10">
          <div className="flex-1 border border-[#FFC870]/40 rounded-3xl p-6 relative min-h-[300px]">
            <svg
              viewBox="0 0 500 300"
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Ось Y */}
              <line
                x1="20"
                y1="20"
                x2="20"
                y2="280"
                stroke="#FFC870"
                strokeWidth="1"
                strokeOpacity="0.7"
              />
              <text x="5" y="25" fill="#FFC870" fontSize="14">
                +
              </text>
              <text x="5" y="285" fill="#FFC870" fontSize="14">
                -
              </text>

              {/* Ось X (базовая линия) */}
              <line
                x1="20"
                y1="280"
                x2="480"
                y2="280"
                stroke="#FFC870"
                strokeWidth="1"
                strokeOpacity="0.7"
              />

              <polyline
                points="30,250 150,250 220,100 300,210 480,210"
                fill="none"
                stroke="#FFC870"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="w-full lg:w-[400px] flex flex-col">
            <div className="mb-8">
              <div className="text-[#FFC870] text-lg mb-2">Шанс дефолта</div>
              <div className="flex items-baseline gap-1">
                <div className="text-[80px] font-medium tracking-tighter text-[#FAEBD7] leading-none">
                  {client.chance}
                </div>
                <span className="text-5xl text-[#FAEBD7]">%</span>
              </div>
            </div>

            <div className="flex flex-col flex-1 mb-8">
              <div className="text-[#FFC870] text-lg mb-3">Основные пробелы:</div>
              <ul className="text-[#FAEBD7]/80 text-sm flex flex-col gap-1.5 list-none pl-0">
                {client.issues.map((issue, idx) => (
                  <li key={idx}>{issue}</li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 mt-auto">
              <OutlineButton className="flex-1" onClick={() => console.log('Принято', id)}>
                Принять запрос
              </OutlineButton>
              <OutlineButton className="flex-1" onClick={() => console.log('Отказано', id)}>
                Отказать в запросе
              </OutlineButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
