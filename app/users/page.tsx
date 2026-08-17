import React from "react";
import mysql from "mysql2/promise";
import Link from "next/link";

async function UserList() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "address_book",
  });

  const [result] = await connection.query("select * from users");
  const data = result as [];
  return (
    <>
      <ul>
        {data.map((u: any) => {
          return (
            <li>
              <Link href={"/users/" + u.id}>{u.username}</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default UserList;
