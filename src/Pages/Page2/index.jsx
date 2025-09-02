import React from "react";
import Accordion from "../../Components/Accordion";
import ProgramCard from "../../Components/ProgramCard";
import Stepper from "../../Components/Stepper";
import { BsTelegram, BsWhatsapp, BsInstagram } from "react-icons/bs";

function Page2() {
  const steps = [
    {
      id: 1,
      title: "پرداخت موفق و ثبت  درخواست برنامه",
      description: "درخواست شما ثبت شده و اطلاعات برای مربی ارسال شده است",
      status: "done",
    },
    {
      id: 2,
      title: "تایید مربی",
      description: "منتظر تایید و شروع طراحی برنامه توسط مربی هستیم",
      status: "active",
    },
    {
      id: 3,
      title: "طراحی برنامه",
      description:
        "مربی در حال طراحی برنامه شما است و طی روزهای آینده برایتان ارسال میکند",
      status: "pending",
    },
    {
      id: 4,
      title: "دانلود برنامه",
      description: "همین الان میتونید برنامه خودتون رو دانلود کنید",
      status: "pending",
    },
  ];

  return (
    <div className="max-w-md mx-auto p-6">
      <ProgramCard title="برنامه عضله سازی یاقوت" coach="محمد ناظری" />

      <Stepper steps={steps} />

      <Accordion title="جزئیات برنامه">
        <div className="text-gray-700 space-y-4 pb-4">
          <p>
            <strong>نام ورزشکار:</strong> امیررضا جهانگیری
          </p>
          <p>
            <strong>مربی:</strong> احسان نفری
          </p>
          <p>
            <strong>مبلغ پرداختی:</strong> 8,000,000 تومان
          </p>
          <p>
            <strong>تاریخ خرید:</strong> 1404/04/14
          </p>
          <p>
            <strong>مدت زمان برنامه:</strong> 4 هفته
          </p>
          <p>
            <strong>سطح برنامه:</strong> پیشرفته
          </p>
          <p>
            <strong>اولویت برنامه:</strong> افزایش قدرت، افزایش حجم
          </p>
        </div>
      </Accordion>

      <Accordion title="اطلاعات مربی">
        <div className="text-gray-700 space-y-4 pb-4">
          <div className="flex flex-col gap-4 mt-4">
            <a
              href="https://t.me/username"
              target="_blank"
              className="w-full flex items-center justify-center gap-5 bg-blue-500 text-white py-3 rounded-xl text-lg font-semibold"
            >
              <BsTelegram className="w-6 h-6" />
              ارتباط در تلگرام
            </a>

            <a
              href="https://wa.me/1234567890"
              target="_blank"
              className="w-full flex items-center justify-center gap-3 bg-green-600 text-white py-3 rounded-xl text-lg font-semibold"
            >
              <BsWhatsapp className="w-6 h-6" />
              ارتباط در واتساپ
            </a>

            <a
              href="https://instagram.com/username"
              target="_blank"
              className="w-full flex items-center justify-center gap-1 bg-gradient-to-r from-orange-400 to-pink-700 text-white py-3 rounded-xl text-lg font-semibold"
            >
              <BsInstagram className="w-5 h-5" />
              ارتباط در اینستاگرام
            </a>
          </div>
        </div>
      </Accordion>
    </div>
  );
}

export default Page2;
