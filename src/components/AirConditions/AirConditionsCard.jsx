function AirConditionCard({ icon, label, value }) {
  return (
    <div className="flex flex-row gap-3 items-center p-3 rounded-xl">
      <ion-icon name={icon} class="text-5xl text-slate-300"></ion-icon>

      <div className="flex flex-col">
        <p className="capitalize text-slate-500 text-lg">{label}</p>
        <p className="text-slate-300 text-3xl">{value}</p>
      </div>
    </div>
  );
}

export default AirConditionCard;
