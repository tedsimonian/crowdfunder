import Container from "~/components/ui/container";

const PageContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <main className={className}>
      <Container>{children}</Container>
    </main>
  );
};

export default PageContainer;
