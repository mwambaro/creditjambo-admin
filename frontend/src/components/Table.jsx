export default function Table({ data, columns }) {
  if (!data?.length) return <p>No data available.</p>;

  return (
    <table className="w-full border mt-4">
      <thead>
        <tr className="bg-blue-600 text-white">
          {columns.map((col, i) => (
            <th key={i} className="p-2 text-left">{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="odd:bg-gray-100 even:bg-white">
            {columns.map((col, j) => (
              <td key={j} className="p-2">{row[col.accessor]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
