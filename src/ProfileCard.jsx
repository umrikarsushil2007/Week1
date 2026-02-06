function ProfileCard({ name, id, role, status }) {
  return (
    <div className="card">
      <h2 className="name">{name}</h2>
      <p className="id">{id}</p>
      <p className="role">{role}</p>

      <p className={status === "Online" ? "status-online" : "status-offline"}>
        {status}
      </p>
    </div>
  );
}

export default ProfileCard;
