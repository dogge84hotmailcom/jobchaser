type PropsHandler = {
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  searchword: string;
};

export default function SearchInput({
  onSearchChange,
  searchword,
}: PropsHandler) {
  const handleSubmit = (eve: React.FormEvent<HTMLFormElement>) => {
    eve.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        <h3>Jobsearcher:</h3>
        <input
          className="inputSearchWord"
          type="text"
          placeholder="Job title..."
          value={searchword}
          onChange={onSearchChange}
        ></input>
      </label>
    </form>
  );
}
