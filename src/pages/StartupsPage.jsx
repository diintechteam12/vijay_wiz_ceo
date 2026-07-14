import Future from "../components/Future";
import Startups from "../components/Startups";

export default function StartupsPage() {
  return (
    <div className="w-full flex flex-col pt-24 min-h-screen">
      <Future />
      <Startups />
    </div>
  );
}
