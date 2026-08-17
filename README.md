GET ALL Steps

Step 01: Install new project using “npx create-next-app@latest”

Step 02: cd to new project

Step 03: open project in visual studio code using “code .”

Step 04: install dependencies using “npm i mysql2”

Step 05: Boot server using “npm run dev”

Step 06: create page.tsx inside /app/users directory

Step 07: import mysql from “mysql2/promise”
import mysql from "mysql2/promise";

Step 08: create connection
const connection = await mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "address_book",
});

Step 09: Fire query
const [result] = await connection.query("select \* from users");

Step 10: convert results to array
const data = result as [];

Step 11: render data to screen
<ul>
{data.map((u: any) => {
return <li>{u.username}</li>;
})}
</ul>

Get By ID Steps

Step 01: Create page.tsx inside /app/users/[id] folder

Step 02: import mysql from “mysql2/promise”

Step 03: create a connection

Step 04: get id from parameter
UserDetail({ params }: { params: Promise<{ id: number }> })

const { id } = await params;

Step 05: fire query
const [result] = await connection.query("select \* from users where id=" + id);

Step 06: convert to array

Step 07: render data on page
