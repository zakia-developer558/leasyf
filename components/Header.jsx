"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Logo from "@/assets/leasylogo.svg"
import SearchInput from "@/components/SearchInput"
import Button from "@/components/Button"
import HeaderNav from "@/components/HeaderNav"

import BurgerIcon from "@/components/icons/BurgerIcon"
import UserIcon from "@/components/icons/UserIcon"
import LockIcon from "@/components/icons/LockIcon"
import GraphIcon from "@/components/icons/GraphIcon"
import NotificationIcon from "@/components/icons/NotificationIcon"
import PlusCircleIcon from "@/components/icons/PlusCircleIcon"
import SearchIcon from "@/components/icons/SearchIcon1"
import UserPhoto from "@/assets/user-photo.png"
import NotificationToast from "@/components/NotificationToast"

const SHOW_DESKTOP_NAV_ROUTES = [
  "/",
  "/price-list",
  "/about-us",
  "/regulation",
  "/privacy-policy",
  "/contact-us",
  "/discover",
  "/faqs",
]

const SHOW_IS_AUTH_ROUTES = [
  "/dashboard",
  "/dashboard/rental",
  "/dashboard/add-an-ad",
  "/dashboard/settings",
  "/dashboard/opinions",
]

const DashboardLogo = () => (
  <div className="flex items-center gap-3">
    <GraphIcon />
    <span className="text-chineseBlack text-lg font-bold">Dashboard</span>
  </div>
)

const Header = ({ isDashboard = false, className }) => {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  const flatBtnBaseClasses = "w-8 h-8 flex items-center justify-center"
  const pathname = usePathname()
  const router = useRouter()
  const showNavOnDesktop = SHOW_DESKTOP_NAV_ROUTES.includes(pathname)
  const isAuth = SHOW_IS_AUTH_ROUTES.includes(pathname)

  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const token = localStorage.getItem("token")
        if (token) {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/notification/notifications/unread-count`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          )
          const data = await response.json()
          if (response.ok) {
            setUnreadCount(data.unreadCount || 0)
          }
          
        }
      } catch (error) {
        console.error("Error fetching unread count:", error)
      }
    }

    fetchUnreadCount()
    
    // Refresh count when tab becomes visible
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchUnreadCount()
      }
    }
    
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [pathname])

  const openNav = () => {
    setIsNavOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeNav = () => {
    setIsNavOpen(false)
    document.body.style.overflow = "unset"
  }

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
  }

  const triggerNotification = () => {
    setShowToast(true)
    // Refresh count after clicking
    setUnreadCount(prev => Math.max(0, prev - 1))
  }

  const handleLogoClick = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
    token ? router.push("/dashboard") : router.push("/")
  }

  return (
    <>
      <header
        className={cn(
          "relative z-40 bg-white p-4 flex justify-between items-center max-1100:flex-wrap max-700:flex-wrap max-700:justify-center max-700:gap-4",
          isNavOpen && "z-50",
          className,
          isSearchOpen && "px-4 pt-4 pb-0",
        )}
      >
        <div className="order-1 flex items-center gap-5">
          <div onClick={handleLogoClick} className="cursor-pointer">
            <Image
              src={Logo || "/placeholder.svg"}
              width={145}
              height={54}
              priority
              alt="Logo"
              className="w-[145px] h-[54px] xl:w-[200px] xl:h-[75px]"
            />
          </div>
          {isDashboard && <DashboardLogo />}
        </div>

        <HeaderNav
          isOpen={isNavOpen}
          onClose={closeNav}
          className={cn("hidden", showNavOnDesktop && "block max-1024:hidden", isNavOpen && "block max-1024:block")}
        />

        {!showNavOnDesktop && (
          <SearchInput
            className="w-[450px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 order-2
              max-1250:w-[300px] max-1100:w-full max-1100:mt-4 max-1100:relative max-1100:top-0 max-1100:left-0 
              max-1100:translate-x-0 max-1100:translate-y-0 max-1100:order-last"
            placeholder="Czego szukasz....?"
            isSecondary
          />
        )}

        <div className={cn("flex gap-3 items-center order-3 max-620:gap-3", isAuth && "gap-5")}>
          {showNavOnDesktop && (
            <Button
              variant="flat"
              className={cn("group transition duration-300 ease-in-out rounded-full", flatBtnBaseClasses)}
              onClick={toggleSearch}
            >
              <SearchIcon />
            </Button>
          )}

          {isDashboard && (
            <Button variant="secondary" className="font-firaSans font-medium" path="/dashboard/add-an-ad">
              <PlusCircleIcon /> Dodaj ogłoszenie
            </Button>
          )}

          <Button
            variant="flat"
            className={cn(
              "group transition duration-300 ease-in-out",
              flatBtnBaseClasses,
              !isAuth && "mr-2",
              showNavOnDesktop && "hidden max-1024:block",
            )}
            onClick={openNav}
          >
            <BurgerIcon className="group-hover:fill-[#0d7a50]" />
          </Button>

          {!isAuth && (
            <>
              <Button
                className="px-3 font-firaSans"
                onClick={() => {
                  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
                  if (token) {
                    router.push("/dashboard");
                  } else {
                    router.push("/login");
                  }
                }}
              >
                <UserIcon />
                Zaloguj się
              </Button>

              <Button path={"/register"} variant="secondary" className="px-3 font-firaSans">
                <LockIcon />
                Zarejestruj
              </Button>
            </>
          )}

          {isDashboard && (
            <Button 
              variant="flat" 
              className={cn(
                "group relative hover:bg-gray-100 rounded-full",
                flatBtnBaseClasses
              )} 
              onClick={triggerNotification}
            >
              <NotificationIcon className="group-hover:fill-fireOpal transition duration-300 ease-in-out" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 min-w-[18px] h-[18px] bg-fireOpal rounded-full 
                flex items-center justify-center
              - text-white
              + text-neutral-900                 // or text-white if you make the bg darker
                text-xs font-bold px-1 border-2 border-white
              + drop-shadow-[0_1px_1px_rgba(0,0,0,.5)]
                transform scale-100 transition-transform duration-200 group-hover:scale-110">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
              )}
            </Button>
          )}

          {isAuth && (
            <Button
              className="group relative w-12 h-12 p-0 rounded-full bg-transparent border border-[#ddd] 
                hover:bg-transparent shadow-doobleSmallShadow"
            >
              <Image
                src={UserPhoto || "/placeholder.svg"}
                alt="User photo"
                className="absolute left-1/2 top-1/2 
                  -translate-x-1/2 -translate-y-1/2 w-10 h-10"
              />
              <div
                role="presentation"
                className="w-full h-full border-[3px] border-green rounded-full 
                  transition duration-300 ease-in-out group-hover:border-[#0d7a50]"
              ></div>
            </Button>
          )}
        </div>

        <div
          className={cn(
            "hidden fixed z-30 top-0 right-0 bottom-0 w-full left-0 bg-black opacity-50",
            isNavOpen && "block",
          )}
          onClick={() => closeNav()}
        ></div>
      </header>

      {showNavOnDesktop && (
        <div
          className={cn(
            "w-full bg-white overflow-hidden transition-all duration-500 ease-in-out pb-4 mb-4",
            isSearchOpen ? "max-h-32 opacity-100 py-4 px-4" : "max-h-0 opacity-0 py-0 px-4",
          )}
        >
          <SearchInput
            className="w-full max-w-[800px] mx-auto transition-opacity duration-500 ease-in-out"
            placeholder="Czego szukasz....?"
            isSecondary
          />
        </div>
      )}

      {showToast && <NotificationToast message="Masz nowe powiadomienie!" onClose={() => setShowToast(false)} />}
    </>
  )
}

export default Header