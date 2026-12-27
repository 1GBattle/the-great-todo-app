import TodoPageTopBar from "../../components/TodoPageTopBar";

export default function TodoPageLayout({
  children,
}: LayoutProps<"/todos/[id]">) {
  return (
    <div className="h-full">
      <div className="h-2/6">
        <TodoPageTopBar />
      </div>
      <div className="h-4/6">{children}</div>
    </div>
  );
}
