import Rating from "./components/Rating";

const App = () => {
  return (
    <div>
      <Rating
        heading="How do you feel about React?"
        feedbackMessages={[
          "Hate it",
          "Dislike it",
          "It's okay",
          "Like it",
          "Love it",
        ]}
      />
    </div>
  );
};

export default App;
