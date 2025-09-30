import { useEffect, useState } from 'react'
import { deletePost, getPost } from '../Api/PostApi'
import Form from './Form'

function Post() {
  const [datas, setDatas] = useState([])
  const [ updatePost, setUpdatePost ] = useState({})

  const getPostData = async () => {
    const res = await getPost()
    setDatas(res.data)
  }

  useEffect(() => {
    getPostData()
  }, [])

  const handleDeletePost = async (id) => {
    try {
      const res = await deletePost(id)
      if (res.status === 200) {
        const postUpdate = datas.filter((data) => data.id !== id)
        setDatas(postUpdate)
      } else {
        console.log('Failed to delete data:', res.data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleUpdatePost = (data) => {
    setUpdatePost(data);
  }

  return (
    <div
      style={{
        maxWidth: '600px',
        margin: '40px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        backgroundColor: '#fdfdfd',
      }}
    >
      <section style={{ marginBottom: '30px' }}>
        <Form datas={datas} setDatas={setDatas} updatePost= {updatePost} setUpdatePost= {setUpdatePost}/>
      </section>

      <section>
        <h3 style={{ marginBottom: '20px' }}>Post List</h3>
        <ol style={{ paddingLeft: '20px' }}>
          {datas.map((data) => {
            const { id, body, title } = data
            return (
              <li
                key={id}
                style={{
                  marginBottom: '20px',
                  padding: '15px',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  backgroundColor: '#fff',
                  // display: "grid"
                }}
              >
                <p>Id: {id}</p>
                <p style={{ fontWeight: 'bold', margin: '0 0 5px 0' }}>
                  Title: {title}
                </p>
                <p style={{ margin: '0 0 10px 0' }}>Body: {body}</p>
                <button
                  style={{
                    marginRight: '10px',
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: '#28a745',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                  onClick={() => handleUpdatePost(data)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeletePost(id)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: '#dc3545',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}

export default Post
