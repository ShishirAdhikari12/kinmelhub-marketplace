import { Link, usePage } from '@inertiajs/react'
import React from 'react'
import MiniCartDropdown from './MiniCartDropdown';

export const Navbar = () => {
  const { auth, totalQuantity } = usePage().props;
  const { user } = auth;

  return (
    <div className="navbar bg-base-100 shadow-sm max-w-[3840px] mx-auto">
      <div className="flex-1">
        <Link href={route('dashboard')} className="btn btn-ghost text-xl">KinmelHub</Link>
      </div>
      <div className="flex-none">

        {user && <>
          <MiniCartDropdown />
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  alt="profile"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <Link href={route('profile.edit')} className="justify-between">
                  Profile
                </Link>
              </li>
              <li><Link href={route('logout')} method="post" as="button">
                Logout
              </Link></li>
            </ul>
          </div>
        </>}
        {!user && <>
          <Link
            href={route('login')}
            className="mr-2 btn btn-soft "
          >
            log in
          </Link>
          <Link
            href={route('register')}
            className="mr-2 btn btn-primary"
          >
            Register
          </Link>
        </>}

      </div>
    </div>
  )
}
