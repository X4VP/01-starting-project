import TabButton from './TabButton';

export default function TabButtons({ selectedTopic, onSelect }) {
  return (
    <section id="examples">
      <menu>
        <TabButton isSelected={selectedTopic === 'components'} onClick={() => onSelect('components')}>
          Components
        </TabButton>
        <TabButton isSelected={selectedTopic === 'jsx'} onClick={() => onSelect('jsx')}>
          JSX
        </TabButton>
        <TabButton isSelected={selectedTopic === 'props'} onClick={() => onSelect('props')}>
          Props
        </TabButton>
        <TabButton isSelected={selectedTopic === 'state'} onClick={() => onSelect('state')}>
          State
        </TabButton>
      </menu>
    </section>
  );
}