import Button from "../shared/Button";

export default function FormAddFriend() {
  return (
    <form className="form-add-friend">
      <label>👫 Friend name</label>
      <input type="text" value="name" />

      <label>🌄 Image URL</label>
      <input type="text" value="https://i.pravatar.cc/48" />

      <Button>Add</Button>
    </form>
  );
}
