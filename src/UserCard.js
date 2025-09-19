import React from "react";
import { Card, Popconfirm } from "antd";
import { EditOutlined, DeleteOutlined, LikeOutlined } from "@ant-design/icons";

function UserCard({ user, onEdit, onDelete }) {
  const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}&mood=happy`;

  return (
    <Card
      hoverable
      cover={
        <img
          alt={user.username}
          src={avatarUrl}
          style={{ width: "100%", height: 200, objectFit: "contain" }}
        />
      }
      actions={[
        <LikeOutlined key="like" />,
        <EditOutlined key="edit" onClick={onEdit} />,
        <Popconfirm
          key="delete"
          title="Are you sure to delete this user?"
          onConfirm={onDelete}
          okText="Yes"
          cancelText="No"
        >
          <DeleteOutlined />
        </Popconfirm>,
      ]}
    >
      <Card.Meta
        title={user.name}
        description={
          <>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Company:</strong> {user.company.name}
            </p>
            <p>
              <strong>Website:</strong> {user.website}
            </p>
            <p>
              <strong>Address:</strong> {user.address.street},{" "}
              {user.address.city}
            </p>
          </>
        }
      />
    </Card>
  );
}

export default UserCard;
