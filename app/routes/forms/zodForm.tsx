import { useParams } from "react-router";

const ZodForm = () => {
  const params = useParams();
  console.log("params ", params);
  return (
    <div>
      <h1>Zod Form {params.id}</h1>
    </div>
  );
};

export default ZodForm;
