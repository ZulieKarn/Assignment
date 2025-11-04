

import { useEffect, useState } from "react";
import { Card, Table, Button, Modal } from "antd";
import axios from "axios";

const UserTable = () => {
  const [id, setId] = useState<number | null>(null);
  const [deletes, setDeletes] = useState(false);
  const [edit, setEdit] = useState(false);
  const [userData, setUserData] = useState<any[]>([]);
  const [userDataById, setUserDataById] = useState<any>(null);

  // Fetch all users
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUserData(response.data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch user by ID
  useEffect(() => {
    if (id) {
      axios
        .get(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((response) => setUserDataById(response.data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  // Delete user
  const handleRecord = () => {
    if (!id) return;
    axios
      .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        setUserData((prev) => prev.filter((user) => user.id !== id));
        setDeletes(false);
        setId(null);
      })
      .catch((err) => console.error(err));
  };

  // Table columns
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    //   responsive: ["xs", "sm", "md", "lg"],
    },
    {
      title: "Email",
      dataIndex: "email",
    //   responsive: ["sm", "md", "lg"],
    },
    {
      title: "Company",
      dataIndex: "company",
      render: (_: any, record: any) => <div>{record?.company?.name}</div>,
    //   responsive: ["md", "lg"],
    },
    {
      title: "Actions",
      render: (_: any, record: any) => (
        <div className="flex flex-wrap gap-2">
          <Button
            type="link"
            onClick={() => {
              setEdit(true);
              setId(record?.id);
            }}
          >
            View
          </Button>
          <Button
            type="link"
            danger
            onClick={() => {
              setId(record.id);
              setDeletes(true);
            }}
          >
            Delete
          </Button>
        </div>
      ),
    //   responsive: ["xs", "sm", "md", "lg"],
    },
  ];

  return (
    <div className="w-full px-4 md:px-8 mt-10">
      <Card
        title="User Table"
        className="shadow-md rounded-lg overflow-hidden max-w-[1200px] mx-auto"
      >
        <Table
          dataSource={userData}
          columns={columns}
          pagination={{ pageSize: 5 }}
          rowKey="id"
          scroll={{ x: true }}
          className="overflow-x-auto"
        />
      </Card>

      {/* View Modal */}
      {edit && (
        <Modal
          open={edit}
          onCancel={() => setEdit(false)}
          footer={null}
          title="User Details"
          centered
          width="90%"
          style={{ maxWidth: 500 }}
        >
          <Card>
            <div className="flex flex-col gap-2 text-[16px]">
              <div>
                <strong>Name:</strong> {userDataById?.name}
              </div>
              <div>
                <strong>Email:</strong> {userDataById?.email}
              </div>
              <div>
                <strong>Company:</strong> {userDataById?.company?.name}
              </div>
            </div>
          </Card>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deletes && (
        <Modal
          open={deletes}
          onCancel={() => setDeletes(false)}
          footer={null}
          title="Confirm Deletion"
          centered
          width="90%"
          style={{ maxWidth: 400 }}
        >
          <Card>
            <p className="text-[16px] mb-4">
              Are you sure you want to delete this user?
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button danger onClick={handleRecord}>
                Delete
              </Button>
              <Button onClick={() => setDeletes(false)}>Cancel</Button>
            </div>
          </Card>
        </Modal>
      )}
    </div>
  );
};

export default UserTable;


