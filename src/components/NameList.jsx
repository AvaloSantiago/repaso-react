function NameList() {
  const names = ['Alice', 'Bob', 'Charlie', 'David'];

  return (
    <div>
      {names.map((name, index) => (
        <p key={index}>{name}</p>
      ))}
    </div>
  );
}

export default NameList;
