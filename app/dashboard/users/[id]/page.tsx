

export default async function UserClient({params}: { params: Promise <{id: string}>}) {
    const {id} = await params
  return <div>User {id}</div>;
}