import SubTaskCard from "./SubTaskCard";

export default function SubTaskList() {
  return (
    <div className="flex flex-col gap-4">
      <SubTaskCard />
      <SubTaskCard />
      <SubTaskCard />
    </div>
  );
}
