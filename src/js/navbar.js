import { useEffect, useState } from 'react'

export default function useNavbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [activeMenu, setActiveMenu] = useState(null)
    const [lang, setLang] = useState('ID')
    const [currency, setCurrency] = useState('IDR')
    const [mobileAccordion, setMobileAccordion] = useState({
        rooms: false,
        dining: false,
    })

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30)
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    useEffect(() => {
        document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''

        return () => {
            document.body.style.overflow = ''
        }
    }, [mobileMenuOpen])

    const openRoomsMenu = () => {
        setActiveMenu('rooms')
    }

    const openDiningMenu = () => {
        setActiveMenu('dining')
    }

    const closeDesktopMenu = () => {
        setActiveMenu(null)
    }

    const openMobileMenu = () => {
        setMobileMenuOpen(true)
    }

    const closeMobileMenu = () => {
        setMobileMenuOpen(false)

        setMobileAccordion({
            rooms: false,
            dining: false,
        })
    }

    const toggleRoomsAccordion = () => {
        setMobileAccordion((current) => ({
            ...current,
            rooms: !current.rooms,
        }))
    }

    const toggleDiningAccordion = () => {
        setMobileAccordion((current) => ({
            ...current,
            dining: !current.dining,
        }))
    }

    const selectID = () => {
        setLang('ID')
    }

    const selectEN = () => {
        setLang('EN')
    }

    const changeCurrency = (event) => {
        setCurrency(event.target.value)
    }

    return {
        state: {
            isScrolled,
            mobileMenuOpen,
            activeMenu,
            lang,
            currency,
            mobileAccordion,
        },
        actions: {
            openRoomsMenu,
            openDiningMenu,
            closeDesktopMenu,
            openMobileMenu,
            closeMobileMenu,
            toggleRoomsAccordion,
            toggleDiningAccordion,
            selectID,
            selectEN,
            changeCurrency,
        },
    }
}