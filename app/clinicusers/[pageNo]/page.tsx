import React from "react";
import mysql from "mysql2/promise";
async function ClinicPage({ params }: { params: Promise<{ pageNo: number }> }) {
  const { pageNo } = await params;
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "clinic_queue",
  });
  const perPage = 10;
  const offset = (pageNo - 1) * perPage;
  const [result] = await connection.query(
    `select * from User limit ${offset},${perPage}`,
  );
  const data = result as [];
  return (
    <div>
      <ul>
        {data.map((u: any) => {
          return <li>{u.name}</li>;
        })}
      </ul>
    </div>
  );
}

export default ClinicPage;
