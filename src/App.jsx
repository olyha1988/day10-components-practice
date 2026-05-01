import Header from "./compo/Header";
import Footer from "./compo/Footer";
import Content from "./compo/Content";
import UserCard from "./compo/UserCard";
import Button from "./Button";
import Profile from "./Profile";
import Message from "./Message";
import Function from "./Function";
import Heading from "./Heading";
function App() {
  
  return(<div>
<Header/>
<Heading  headingtext="welcome to our good website"/>
<Heading  headingtext="welcome to all"/>
<Heading  headingtext="welcome to our service"/>
<Content/>
<UserCard/>
<Profile/>
<Message/>
<Function/>
<Button/>
<Footer/>
    </div>);
}

export default App
