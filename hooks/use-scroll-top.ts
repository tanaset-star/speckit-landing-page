import * as React from "react"

/**
 * Hook สำหรับตรวจสอบว่าผู้ใช้ scroll ไปที่ด้านบนของ viewport หรือไม่
 * 
 * @param threshold - ระยะ threshold (pixels) ที่จะพิจารณาว่าอยู่ที่ด้านบน (default: 0)
 * @returns object ที่มี:
 *   - isAtTop: boolean - อยู่ที่ด้านบนของ viewport หรือไม่
 *   - scrollY: number - ตำแหน่ง scroll ปัจจุบัน
 */
export function useScrollTop(threshold = 0) {
  const [isAtTop, setIsAtTop] = React.useState<boolean>(true)
  const [scrollY, setScrollY] = React.useState<number>(0)

  React.useEffect(() => {
    // ตรวจสอบว่าเป็น browser environment
    if (typeof window === "undefined") {
      return
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY || window.pageYOffset
      setScrollY(currentScrollY)
      setIsAtTop(currentScrollY <= threshold)
    }

    // ตั้งค่าเริ่มต้น
    handleScroll()

    // เพิ่ม event listener
    window.addEventListener("scroll", handleScroll, { passive: true })

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [threshold])

  return { isAtTop, scrollY }
}

/**
 * Hook แบบง่ายที่ return เฉพาะ boolean สำหรับตรวจสอบว่าอยู่ที่ด้านบนหรือไม่
 * 
 * @param threshold - ระยะ threshold (pixels) ที่จะพิจารณาว่าอยู่ที่ด้านบน (default: 0)
 * @returns boolean - อยู่ที่ด้านบนของ viewport หรือไม่
 */
export function useIsScrollTop(threshold = 0): boolean {
  const { isAtTop } = useScrollTop(threshold)
  return isAtTop
}

