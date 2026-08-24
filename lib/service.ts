import { IconType } from "react-icons"
import { MdSecurity, MdLocalHospital, MdOutlineHealthAndSafety } from "react-icons/md"
import { FaAmbulance, FaUserMd, FaHeartbeat, FaFlask, FaWheelchair } from "react-icons/fa"

interface Services {
    id: string,
    icon: IconType,
    title: string,
    description: string
}

const services: Services[] = [
    {
        id: '1',
        icon: MdSecurity,
        title: 'Safe and Secure',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    },
    {
        id: '2',
        icon: FaAmbulance,
        title: 'Emergency Care',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    },
    {
        id: '3',
        icon: FaUserMd,
        title: 'Expert Doctors',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    },
    {
        id: '4',
        icon: FaHeartbeat,
        title: 'Cardiac Care',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    },
    {
        id: '5',
        icon: FaFlask,
        title: 'Lab & Diagnostics',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    },
    {
        id: '6',
        icon: FaWheelchair,
        title: 'Rehabilitation',
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    }
]

export default services