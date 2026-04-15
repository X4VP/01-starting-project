import {CORE_CONCEPTS} from './data';  
import Header from './components/Header';
import CoreConcept from './components/CoreConcept';
      


function UserData() {
  const user= {first:"Xavier", last:"Perez", age:"21"};
  return (
    <div>
      <h2>Name: {user['last']}, {user['first']}</h2>
      <h3>Age: {user['age']}</h3>
    </div>
  )
}

}
function App() {
  return (
    <div>
      <Header />
      <main>
        <section id="core concepts"></section>
        <h2>Time to get started!</h2>
        <ul>
          <CoreConcept 
          {
            ...CORE_CONCEPTS[0]
          }
          />
          <CoreConcept 
          {
            ...CORE_CONCEPTS[1]
          }
          />
          <CoreConcept 
          {
            ...CORE_CONCEPTS[2]
          }
          />
          <CoreConcept 
          {
            ...CORE_CONCEPTS[3]
          }
          />
        </ul>
      </main>
      <UserData />
    </div>
  );
}

export default App;
        </ul>
      </main>
      <UserData />
    </div>
  );
}

export default App;
