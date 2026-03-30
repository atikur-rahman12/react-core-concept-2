export default function Friend({ friend }) {
  const { name, username, email, phone, website } = friend;

  return (
    <div className="friendsCard">
      <h4>Name : {name}</h4>
      <p>Username : {username}</p>
      <p>E-mail : {email}</p>
      <p>Phone : {phone}</p>
      <p>Website : {website}</p>
    </div>
  );
}
