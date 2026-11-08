import WidgetCard from "../containers/WidgetCard";

type Props = {
  title: React.ReactNode;
  text: string;
  collapsedHeight?: number;
};

function TextWidget({ title, text, collapsedHeight }: Props) {

  const paragraphs = text.split('\n');

  return (
    <WidgetCard
      title={title}
      expandable
      collapsedHeight={collapsedHeight}
    >
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </WidgetCard>
  )
}

export default TextWidget;