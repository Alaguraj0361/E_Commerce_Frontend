'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid, Heart, ShoppingBag, User } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';

export const BottomNav = () => {
  const pathname = usePathname();
  const { setIsCartOpen, getTotalItemsCount } = useCartStore();
  const { products: wishlistProducts } = useWishlistStore();
  const { isAuthenticated } = useAuthStore();

  const totalCartCount = getTotalItemsCount();
  const wishlistCount = wishlistProducts.length;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-xl border-t border-[#E6CA89]/75 py-1.5 px-2 shadow-[0_-10px_30px_rgba(78,2,58,0.12)]">
      <div className="flex items-center justify-around max-w-md mx-auto">
        <Link
          href="/"
          className={`relative flex flex-col items-center gap-0.5 py-1 px-3 text-[10px] font-medium rounded-2xl transition-colors ${
            pathname === '/'
              ? 'text-[#720156] font-semibold bg-[#FAF0F6] border border-[#E5C47B]/65'
              : 'text-[#7C6F88] hover:text-[#720156]'
          }`}
        >
          {pathname === '/' && (
            <span className="absolute -top-1.5 inset-x-3 h-[2px] rounded-full bg-gradient-to-r from-[#B88424] via-[#F2D27E] to-[#B88424]" />
          )}
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/shop"
          className={`relative flex flex-col items-center gap-0.5 py-1 px-3 text-[10px] font-medium rounded-2xl transition-colors ${
            pathname === '/shop'
              ? 'text-[#720156] font-semibold bg-[#FAF0F6] border border-[#E5C47B]/65'
              : 'text-[#7C6F88] hover:text-[#720156]'
          }`}
        >
          {pathname === '/shop' && (
            <span className="absolute -top-1.5 inset-x-3 h-[2px] rounded-full bg-gradient-to-r from-[#B88424] via-[#F2D27E] to-[#B88424]" />
          )}
          <Grid className="w-5 h-5" />
          <span>Shop</span>
        </Link>

        <Link
          href="/wishlist"
          className={`relative flex flex-col items-center gap-0.5 py-1 px-3 text-[10px] font-medium rounded-2xl transition-colors ${
            pathname === '/wishlist'
              ? 'text-[#720156] font-semibold bg-[#FAF0F6] border border-[#E5C47B]/65'
              : 'text-[#7C6F88] hover:text-[#720156]'
          }`}
        >
          {pathname === '/wishlist' && (
            <span className="absolute -top-1.5 inset-x-3 h-[2px] rounded-full bg-gradient-to-r from-[#B88424] via-[#F2D27E] to-[#B88424]" />
          )}
          <Heart className="w-5 h-5" />
          {wishlistCount > 0 && (
            <span className="absolute top-0 right-1.5 bg-gradient-to-br from-[#8A0368] to-[#560140] text-[#FFF4D4] ring-2 ring-[#FFFDF9] text-[8.5px] font-bold min-w-[15px] h-[15px] px-1 rounded-full flex items-center justify-center leading-none">
              {wishlistCount}
            </span>
          )}
          <span>Wishlist</span>
        </Link>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 py-1 px-3 text-[10px] font-medium text-[#7C6F88] hover:text-[#720156] rounded-2xl transition-colors"
        >
          <ShoppingBag className="w-5 h-5" />
          {totalCartCount > 0 && (
            <span className="absolute top-0 right-1.5 bg-gradient-to-br from-[#8A0368] to-[#560140] text-[#FFF4D4] ring-2 ring-[#FFFDF9] text-[8.5px] font-bold min-w-[15px] h-[15px] px-1 rounded-full flex items-center justify-center leading-none">
              {totalCartCount}
            </span>
          )}
          <span>Cart</span>
        </button>

        <Link
          href={isAuthenticated ? '/account' : '/login'}
          className={`relative flex flex-col items-center gap-0.5 py-1 px-3 text-[10px] font-medium rounded-2xl transition-colors ${
            pathname.startsWith('/account') || pathname.startsWith('/login')
              ? 'text-[#720156] font-semibold bg-[#FAF0F6] border border-[#E5C47B]/65'
              : 'text-[#7C6F88] hover:text-[#720156]'
          }`}
        >
          {(pathname.startsWith('/account') || pathname.startsWith('/login')) && (
            <span className="absolute -top-1.5 inset-x-3 h-[2px] rounded-full bg-gradient-to-r from-[#B88424] via-[#F2D27E] to-[#B88424]" />
          )}
          <User className="w-5 h-5" />
          <span>{isAuthenticated ? 'Account' : 'Login'}</span>
        </Link>
      </div>
    </nav>
  );
};
