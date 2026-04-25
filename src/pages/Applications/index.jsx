import { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useNavigate } from 'react-router-dom';
import { EffectCoverflow } from 'swiper/modules';
import ladyJusticeBg from '@/assets/images/femida.png';

const clientsMockData = [
  { id: 1, name: 'Александр Петрович', chance: 60 },
  { id: 2, name: 'Светлана Игоревна', chance: 15 },
  { id: 3, name: 'Алексей Смирнов', chance: 85 },
  { id: 4, name: 'Ирина Козлова', chance: 45 },
  { id: 5, name: 'Михаил Тарасов', chance: 5 },
];

export const Applications = () => {
  const navigate = useNavigate();

  // Немного магии чтобы фон Lady Justice зафиксировался при скролле
  useEffect(() => {
    document.body.style.backgroundImage = `url(${ladyJusticeBg})`;
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundPosition = 'right bottom';
    document.body.style.backgroundSize = 'contain';

    document.body.style.zIndex = '-2';
    document.body.style.position = 'relative';

    return () => {
      document.body.style.backgroundImage = '';
      document.body.style.zIndex = '';
      document.body.style.position = '';
    };
  }, []);

  return (
    <div className="min-h-[calc(100vh-94px)] w-full relative">
      <h1 className="text-6xl mb-3">Заявки</h1>

      <div className="w-full border border-[#FFC870] rounded-full flex items-center divide-x divide-[#FFC870] mb-3 overflow-x-auto whitespace-nowrap bg-[#222222]/40">
        {[
          'самые новые',
          'самые старые',
          'самые опасные',
          'самые безопасные',
          'самые неоднозначные',
        ].map((filter, index) => (
          <button
            key={filter}
            className={`flex-1 px-8 py-3 text-md font-medium cursor-pointer transition-all duration-300 ${
              index === 0
                ? 'text-[#FAEBD7] bg-[#FFC870]/15'
                : 'text-[#FFC870] hover:bg-[#FFC870]/10 hover:text-[#FAEBD7]'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="border border-[#FFC870] rounded-3xl bg-[#222222]/40 swiper-applications-container py-20 w-full">
        <Swiper
          modules={[EffectCoverflow]}
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          initialSlide={1}
          coverflowEffect={{
            rotate: 45,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          className="w-3/4"
        >
          {clientsMockData.map((client) => (
            <SwiperSlide
              key={client.id}
              onClick={() => navigate(`/client/${client.id}`)}
              style={{ width: '370px', height: '370px' }}
              className="bg-[#FFC870] rounded-[40px] overflow-hidden p-8 flex flex-col justify-between relative hover:bg-[#FAEBD7]/90 transition-all duration-300 cursor-pointer"
            >
              <div className="flex flex-col h-full">
                <div className="flex flex-col items-start gap-1">
                  <h3 className="text-2xl font-bold text-[#222222] leading-tight">{client.name}</h3>
                </div>

                <div className="flex flex-col items-end">
                  <div className="text-md text-[#222222] font-medium relative z-10 mt-40">
                    шанс дефолта
                  </div>
                  <div className="flex items-baseline gap-1">
                    <div className="text-[100px] font-medium tracking-tighter text-[#222222] leading-none">
                      {client.chance}
                    </div>
                    <span className="text-6xl text-[#222222]">%</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
