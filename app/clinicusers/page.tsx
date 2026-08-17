import React from "react";
import mysql from "mysql2/promise";
async function page() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "clinic_queue",
  });
  const [result] = await connection.query("select * from User");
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

export default page;
