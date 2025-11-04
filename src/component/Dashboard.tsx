

// import React, { useEffect, useState } from 'react';
// import { Card, Col, Row } from 'antd';
// import axios from 'axios';

// const Dashboard = () => {
//     const [data, setData] = useState<any[]>([]);

//     useEffect(() => {
//         axios.get("https://jsonplaceholder.typicode.com/posts")
//             .then((response) => setData(response.data))
//             .catch((err) => console.error(err));
//     }, []);

//     return (
//         <div className="p-5">
//             <Row gutter={[16, 16]}>
//                 {data?.map((post) => (
//                     <Col xs={24} sm={12} md={8} lg={6} key={post.id}>
//                         <Card title={post.title} bordered>
//                             <p>{post.body}</p>
//                         </Card>
//                     </Col>
//                 ))}
//             </Row>
//         </div>
//     );
// };

// export default Dashboard;


import React, { useEffect, useState } from 'react';
import { Card, Col, Row } from 'antd';
import axios from 'axios';

const Dashboard = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => setData(response.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      <h1 className="text-2xl font-semibold mb-6 text-center text-gray-800">
        Dashboard
      </h1>

      <Row gutter={[16, 16]}>
        {data?.map((post) => (
          <Col
            xs={24}  // full width on mobile
            sm={12}  // two per row on small screens
            md={8}   // three per row on medium screens
            lg={6}   // four per row on large screens
            key={post.id}
          >
            <Card
              title={<span className="text-base font-medium">{post.title}</span>}
              bordered
              className="shadow-sm hover:shadow-lg transition-shadow duration-200 h-full"
              bodyStyle={{ height: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <p className="text-gray-700 line-clamp-3">{post.body}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Dashboard;



