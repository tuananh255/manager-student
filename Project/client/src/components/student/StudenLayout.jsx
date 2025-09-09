import { Outlet } from 'react-router-dom';

export default function StudenLayout() {
  return (
    <div className="">
      <div className="">{<Outlet/>}</div>
    </div>
  );
}