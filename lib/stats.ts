import { IconType } from "react-icons";
import { FaUserInjured, FaUserMd, FaProcedures, FaAward } from "react-icons/fa";

interface Statsprop {
    id: string,
    icon: IconType,
    num: string,
    title: string
}

const stats: Statsprop[] = [
    {
        id: '1',
        icon: FaUserInjured,
        num: '10000',
        title: 'Total Patients'
    },
    {
        id: '2',
        icon: FaUserMd,
        num: '5000',
        title: 'Expert Doctors'
    },
    {
        id: '3',
        icon: FaProcedures,
        num: '15000',
        title: 'Surgeries Completed'
    },
    {
        id: '4',
        icon: FaAward,
        num: '700',
        title: 'Awards Won'
    },
]

export default stats