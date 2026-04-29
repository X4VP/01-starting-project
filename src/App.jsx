import { EXAMPLES } from './data';
import Header from './assets/components/Header/Header';
import CoreConcepts from './assets/components/CoreConcept/CoreConcepts';
import TabButtons from './assets/components/TabButton/TabButtons';
import { useState } from 'react';

function UserData() {
  const user = { first: "Xavier", last: "Perez", age: "21" };

  return (
    <div>
      <h2>Name: {user['last']}, {user['first']}</h2>
      <h3>Age: {user['age']}</h3>
    </div>
  );
}

function App() {
  const [selectedTopic, setSelectedTopic] = useState();

  let tabContent = <p>Please select a topic.</p>;
  if (selectedTopic) {
    tabContent = (
      <div id="tab-content">
        <h3>{EXAMPLES[selectedTopic].title}</h3>
        <p>{EXAMPLES[selectedTopic].description}</p>
        <pre>
          <code>{EXAMPLES[selectedTopic].code}</code>
        </pre>
      </div>
    );
  }

  function handleSelect(topic) {
    setSelectedTopic(topic);
  }

  return (
    <div>
      <Header />
      <main>
        <CoreConcepts />
        <TabButtons selectedTopic={selectedTopic} onSelect={handleSelect} />
        {tabContent}
      </main>
    </div>
  );
}

export default App;