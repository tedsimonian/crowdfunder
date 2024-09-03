import { Inngest, EventSchemas } from "inngest";

type HelloWorld = {
  data: {
    name: string;
    stuff: string;
  };
};

type Events = {
  "test/hello.world": HelloWorld;
};

export const inngest = new Inngest({
  id: "my-app",
  schemas: new EventSchemas().fromRecord<Events>(),
});
