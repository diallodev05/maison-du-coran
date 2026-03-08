import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar />
      <main
        className="flex-1 min-w-0 overflow-x-hidden lg:pl-56 xl:pl-64 pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0"
        id="main-content"
      >
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
