import { use } from "react";
import UserData from "./UserData";

const User2 = ({usersPromise}) => {

    const users = use(usersPromise);

   // console.log('user 2 suspense data lond', users);


    return (
        <div>
            <h1>this is user2</h1>
            {
               users.map(userdata => <UserData key={userdata.id} userdata={userdata}></UserData>)
            } 
        </div>
    );
};

export default User2;