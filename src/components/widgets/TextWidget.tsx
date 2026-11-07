import WidgetCard from "../containers/WidgetCard";

type Props = {
  title: React.ReactNode;
  text: string;
};

function TextWidget({ title, text }: Props) {

  const paragraphs = text.split('\n');

  return (
    <WidgetCard
      title={title}
      expandable
    >
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </WidgetCard>
  )
}

export default TextWidget;