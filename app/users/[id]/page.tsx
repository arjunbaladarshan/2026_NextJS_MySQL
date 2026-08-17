import React from "react";
import mysql from "mysql2/promise";
import Link from "next/link";
async function UserDetail({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "address_book",
  });
  const [result] = await connection.query("select * from users where id=" + id);
  const dataTemp = result as [];
  const data = dataTemp[0];
  console.log("Data = ", data);
  return (
    <div>
      <h1>ID = {id}</h1>
      <h1>username = {data.username}</h1>
      <h1>profile_picture = {data.profile_picture}</h1>
      <h1>email = {data.email}</h1>
      <Link href={"/users"}>Back</Link>
    </div>
  );
}

export default UserDetail;
