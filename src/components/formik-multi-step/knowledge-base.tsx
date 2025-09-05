import { Field, FieldArray, Formik, Form } from "formik";

const Knowledgebase = () => {
  return (
    <Formik
      initialValues={{
        targetResponses: [{ question: "", sqlQuery: "" }],
        kpiDefinitions: [{ kpiName: "", description: "", kpiFormula: "" }],
      }}
      onSubmit={(values) => {
        console.log("Form Values:", values);
      }}
    >
      {({ values }) => (
        <Form className="p-4">
          {/* Target Response Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Target Response</h3>
            <FieldArray name="targetResponses">
              {({ push, remove }) => (
                <div>
                  {values.targetResponses.map((_, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 mb-4 border p-4 rounded-md"
                    >
                      <Field
                        name={`targetResponses[${index}].question`}
                        placeholder="Enter question"
                        className="flex-1 border rounded-md p-2"
                      />
                      <Field
                        name={`targetResponses[${index}].sqlQuery`}
                        placeholder="SQL Query (Valid BigQuery SQL Expression)"
                        className="flex-1 border rounded-md p-2"
                      />
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="text-red-500"
                      >
                        ✖
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => push({ question: "", sqlQuery: "" })}
                    className="flex items-center text-blue-500"
                  >
                    <span className="text-xl mr-2">+</span> Add Target Response
                  </button>
                </div>
              )}
            </FieldArray>
          </div>

          {/* KPI Definitions Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">KPI Definitions</h3>
            <FieldArray name="kpiDefinitions">
              {({ push, remove }) => (
                <div>
                  {values.kpiDefinitions.map((_, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-3 gap-4 mb-4 border p-4 rounded-md"
                    >
                      <Field
                        name={`kpiDefinitions[${index}].kpiName`}
                        placeholder="KPI Name"
                        className="border rounded-md p-2"
                      />
                      <Field
                        name={`kpiDefinitions[${index}].description`}
                        placeholder="Description"
                        className="border rounded-md p-2"
                      />
                      <Field
                        name={`kpiDefinitions[${index}].kpiFormula`}
                        placeholder="KPI Formula (Valid BigQuery SQL Expression)"
                        className="border rounded-md p-2"
                      />
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="text-red-500 col-span-3 text-right"
                      >
                        ✖
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      push({ kpiName: "", description: "", kpiFormula: "" })
                    }
                    className="flex items-center text-blue-500"
                  >
                    <span className="text-xl mr-2">+</span> Add KPI Definition
                  </button>
                </div>
              )}
            </FieldArray>
          </div>

          {/* Submit Button */}
        </Form>
      )}
    </Formik>
  );
};

export default Knowledgebase;
