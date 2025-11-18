import Link from 'next/link'

const Dashboard = () => {
    return <ul>
        <li> <Link href="/dashboard/users/1">User 1 </Link></li>
        <li> <Link href="/dashboard/users/2">User 2 </Link></li>
    </ul>
}

export default Dashboard