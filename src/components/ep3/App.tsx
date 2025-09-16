import React, { Component } from "react";

interface UserState {
  id: number;
  name: string;
  address: string;
}

interface UsersStates {
  users: UserState[];
}

export default class App extends Component<object, UsersStates> {
  constructor(props: object) {
    super(props);

    this.state = {
      users: [
        { id: 1, name: "alice", address: "123" },
        { id: 2, name: "alice", address: "123" },
        { id: 3, name: "alice", address: "123" },
      ],
    };
  }
  render() {
    const displayUsers = (users: UserState[]) => {
      if (users) {
        return users.map((val) => (
          <>
            <tr key={val.id}>
              <td>{val.id}</td>
              <td>{val.name}</td>
              <td>{val.address}</td>
            </tr>
          </>
        ));
      } else {
        return (
          <>
            <h1>ko ton tai</h1>
          </>
        );
      }
    };
    return (
      <div>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>{displayUsers(this.state.users)}</tbody>
        </table>
      </div>
    );
  }
}
