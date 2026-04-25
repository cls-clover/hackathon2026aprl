import { useEffect } from 'react';
import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { OutlineButton } from '@/components/ui/OutlineButton';

import ladyBg from '@/assets/images/femida3.png';

export const AddClient = () => {
  useEffect(() => {
    document.body.style.backgroundImage = `url(${ladyBg})`;
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundPosition = 'center bottom';
    document.body.style.backgroundSize = 'cover';

    document.body.style.zIndex = '-2';
    document.body.style.position = 'relative';

    return () => {
      document.body.style.backgroundImage = '';
      document.body.style.zIndex = '';
      document.body.style.position = '';
    };
  }, []);

  const [formData, setFormData] = useState({
    fio: '',
    age: '',
    monthly_income: '',
    employment_years: '',
    loan_amount: '',
    loan_term_months: '',
    interest_rate: '',
    past_due_30d: '',
    inquiries_6m: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      age: Number(formData.age),
      monthly_income: Number(formData.monthly_income),
      employment_years: Number(formData.employment_years),
      loan_amount: Number(formData.loan_amount),
      loan_term_months: Number(formData.loan_term_months),
      interest_rate: Number(formData.interest_rate),
      past_due_30d: Number(formData.past_due_30d),
      inquiries_6m: Number(formData.inquiries_6m),
    };

    console.log('Данные готовы к отправке:', payload);
    alert('Клиент отправлен на проверку! Проверь консоль (F12)');
  };

  return (
    <>
      <h1 className="text-5xl font-light text-[#FFC870] mb-3 text-right tracking-tight">
        Добавление клиента
      </h1>
      <div className="p-8 border border-[#FFC870] rounded-[40px] bg-[#222222]/40 relative z-10 flex flex-col justify-center pt-10">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 w-full max-w-6xl m-auto"
        >
          <div className="flex flex-col gap-6">
            <Input
              label="ФИО"
              name="fio"
              placeholder="Иванов Иван Иванович"
              value={formData.fio}
              onChange={handleChange}
            />
            <Input
              label="Возраст"
              name="age"
              type="number"
              placeholder="29"
              value={formData.age}
              onChange={handleChange}
            />
            <Input
              label="Месячный доход"
              name="monthly_income"
              type="number"
              placeholder="32000"
              value={formData.monthly_income}
              onChange={handleChange}
            />
            <Input
              label="Стаж работы (лет)"
              name="employment_years"
              type="number"
              placeholder="3.5"
              value={formData.employment_years}
              onChange={handleChange}
            />
            <Input
              label="Сумма кредита"
              name="loan_amount"
              type="number"
              placeholder="650000"
              value={formData.loan_amount}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="hidden md:block h-[76px]"></div>{' '}
            <Input
              label="Срок кредита (мес)"
              name="loan_term_months"
              type="number"
              placeholder="48"
              value={formData.loan_term_months}
              onChange={handleChange}
            />
            <Input
              label="Процентная ставка (%)"
              name="interest_rate"
              type="number"
              placeholder="33"
              value={formData.interest_rate}
              onChange={handleChange}
            />
            <Input
              label="Просрочки (30+ дней)"
              name="past_due_30d"
              type="number"
              placeholder="2"
              value={formData.past_due_30d}
              onChange={handleChange}
            />
            <Input
              label="Запросы в БКИ (6 мес)"
              name="inquiries_6m"
              type="number"
              placeholder="4"
              value={formData.inquiries_6m}
              onChange={handleChange}
            />
            <div className="mt-4 flex justify-end">
              <OutlineButton className="w-full md:w-auto px-12 bg-[#FFC870]/10">
                Отправить на анализ
              </OutlineButton>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};
