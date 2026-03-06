//Home.jsx
// import React from 'react'
// import "./Home.css"
// const Home = () => {
//     const users = [
//         { id: 1, name: "John", age: 30 },
//         { id: 2, name: "Jane", age: 25 },
//         { id: 3, name: "Bob", age: 35 }
//     ];
// return <>
//  <div className="table-container">
//     <table className="styled-table"  border={1} cellPadding={10} cellSpacing={0}>
        
//         <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Age</th>
//         </tr>
//         {
//             users.map((user) => (
//                 <tr key={user.id}>
//                     <td>{user.id}</td>
//                     <td>{user.name}</td>
//                     <td>{user.age}</td>
//                 </tr>
//             ))
//         }
//     </table>
//     </div>
//     </>
// }
//  export default Home;
import React from 'react'
import './Home.css'

const Home = () => {
    const users = [
        { id: 1, name: "John", age: 30 },
        { id: 2, name: "Jane", age: 25 },
        { id: 3, name: "Bob", age: 35 }
    ];

    return (
        <div className="table-container">
            <h1>User List</h1>
            <table className="styled-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Home;