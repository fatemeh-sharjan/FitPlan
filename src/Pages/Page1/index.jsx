import ProgramCard from "../../Components/ProgramCard";
import Stepper from "../../Components/Stepper";
import Accordion from "../../Components/Accordion";

function Page1() {
  const steps = [
    {
      id: 1,
      title: "پرداخت موفق و ثبت  درخواست برنامه",
      description: "درخواست شما ثبت شده و اطلاعات برای مربی ارسال شده است",
      status: "active",
    },
    {
      id: 2,
      title: "تایید مربی",
      description: "منتظر تایید و شروع طراحی برنامه توسط مربی هستیم",
      status: "pending",
    },
    {
      id: 3,
      title: "طراحی برنامه",
      description:
        "مربی در حال طراحی طراحی برنامه شما است و طی روزهای آینده برایتان ارسال میکند",
      status: "pending",
    },
    {
      id: 4,
      title: "دانلود برنامه",
      description: "  همین الان میتونید برنامه خودتون رو دانلود کنید",
      status: "pending",
    },
  ];

  return (
    <div className="max-w-md mx-auto p-6">
      <ProgramCard title="برنامه عضله سازی یاقوت" coach="سجاد میری"  />
      <Stepper steps={steps} />

      <Accordion title="جزئیات برنامه"></Accordion>

      <Accordion title="اطلاعات مربی"></Accordion>
    </div>
  );
}

export default Page1;
