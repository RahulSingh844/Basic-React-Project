import Navbar  from "./components/section-01/Navbar";
import Page1content from "./components/section-01/Page1content";
import Section1 from "./components/section-01/section1";
import Section2 from "./components/section-02/section2";
const App = () => {

  const users = [
    {
      img: 'https://plus.unsplash.com/premium_photo-1658506715651-a86bc6be15c0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzd8fGl0JTIwcHJvZmVzc2lvbmFsfGVufDB8MXwwfHx8MA%3D%3D',
      intro: '',
      color:'royalblue',
      tag: 'Satisfied'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1683133457579-baf5689d4d73?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aXQlMjBwcm9mZXNzaW9uYWx8ZW58MHwxfDB8fHww',
      color:'lightseagreen',
      intro: '',
      tag: 'Underserved'
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661760998773-bf8baf08b463?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGl0JTIwcHJvZmVzc2lvbmFsfGVufDB8MXwwfHx8MA%3D%3D',
      color:'orange',
      intro: '',
      tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1752856408620-2e6fc6ac072f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGl0JTIwcHJvZmVzc2lvbmFsfGVufDB8fDB8fHww',
      color:'pink',
      intro: '',
      tag: 'Underwear'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1681489930334-b0d26fdb9ed8?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'black',
      tag:'Average'
    }
  ]
  return (
    <div>
    <Navbar/>
    <Page1content users={users} />
    </div>
    
  )
}
export default App;


  